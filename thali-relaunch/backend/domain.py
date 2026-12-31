"""Pure validation and accounting rules used by the Thali API."""
import re
from datetime import datetime, timezone
from uuid import UUID

TYPES = {"food", "sponsor", "student", "volunteer", "partner", "contact"}
TERMINAL = {"completed", "rejected", "cancelled"}
COMMON = {"name", "phone", "city", "consent", "type"}
FIELDS = {
    "food": {"source", "organisation", "foodType", "foodDescription", "estimatedMeals", "preparedAt", "pickupBy", "storage", "allergens", "address", "untouched", "safe"},
    "sponsor": {"drive", "amount", "estimatedMeals", "notes"},
    "student": {"supportRole", "supportType", "organisation", "notes"},
    "volunteer": {"area", "availability", "notes"},
    "partner": {"organisation", "partnerType", "notes"},
    "contact": {"notes"},
}
ENUMS = {
    "source": {"Restaurant", "Hostel or college mess", "Caterer or event kitchen", "Community kitchen", "Other"},
    "foodType": {"Vegetarian", "Non-vegetarian", "Mixed / packed", "Sealed packaged food"},
    "storage": {"Hot holding", "Refrigerated / cold holding", "Room temperature", "Sealed shelf-stable packaged food", "Unsure"},
    "drive": {"Hospital surroundings", "Railway station surroundings", "Community area", "Where needed most"},
    "supportRole": {"Request support", "Offer support"},
    "supportType": {"Meals or food assistance", "Educational essentials", "Mentoring / opportunities", "Other"},
    "availability": {"Weekdays", "Weekends", "Flexible"},
    "partnerType": {"Restaurant / mess", "College / student organisation", "NGO / community group", "Company / CSR", "Other"},
}
OPTIONAL = {"food": {"allergens"}, "sponsor": {"estimatedMeals", "notes"}, "student": {"organisation"}}
PUBLIC_KEYS = {"id", "type", "status", "createdAt", "updatedAt", "actualMeals", "estimatedMeals"}
STATS = {"meals": 0, "rescues": 0, "drives": 0, "students": 0}

class Invalid(ValueError):
    pass

def utc_now():
    return datetime.now(timezone.utc)

def iso(d):
    return d.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")

def clean_text(value, label, limit=160, optional=False):
    if not isinstance(value, str):
        raise Invalid(f"{label} must be text.")
    value = value.strip()
    if (not value and not optional) or len(value) > limit or any(ord(c)<32 and c not in "\n\t" for c in value):
        raise Invalid(f"Check {label}; maximum {limit} characters.")
    return value

def integer(value, label, limit, minimum=1):
    if type(value) is not int or not minimum <= value <= limit:
        raise Invalid(f"{label} must be a whole number from {minimum} to {limit}.")
    return value

def timestamp(value, label):
    try:
        d = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if d.tzinfo is None:
            raise ValueError()
        return d.astimezone(timezone.utc)
    except (AttributeError, TypeError, ValueError, OverflowError):
        raise Invalid(f"Invalid {label}.")

def request_data(data, now=None):
    if not isinstance(data,dict):
        raise Invalid("Invalid request.")
    kind=data.get("type")
    if not isinstance(kind,str) or kind not in TYPES:
        raise Invalid("Unknown request type.")
    allowed=COMMON | FIELDS[kind]
    if set(data)-allowed:
        raise Invalid("Unknown request fields.")
    req=allowed-OPTIONAL.get(kind,set())
    if not req.issubset(data):
        raise Invalid("Complete all required fields.")
    if data.get("consent") is not True:
        raise Invalid("Consent is required.")
    clean={}
    for k,v in data.items():
        if k in {"consent","untouched","safe"}:
            if v is not True:
                raise Invalid("Required confirmations must be accepted.")
            clean[k]=True
        elif k in {"estimatedMeals","amount"}:
            clean[k]=integer(v,k,1000000 if k=="amount" else 100000)
        elif k in {"preparedAt","pickupBy"}:
            clean[k]=iso(timestamp(v,k))
        elif k in ENUMS:
            if not isinstance(v,str) or v not in ENUMS[k]:
                raise Invalid(f"Invalid {k}.")
            clean[k]=v
        else:
            clean[k]=clean_text(v,k,700 if k in {"notes","foodDescription","address"} else 160,k in OPTIONAL.get(kind,set()))
    phone=clean["phone"]
    if not re.fullmatch(r"[+0-9 ()-]{8,20}",phone) or not 8<=len(re.sub(r"\D","",phone))<=15:
        raise Invalid("Enter a valid contact number.")
    if kind=="food":
        now=now or utc_now()
        prep,pickup=timestamp(clean["preparedAt"],"preparation time"),timestamp(clean["pickupBy"],"pickup deadline")
        if prep>now or pickup<=now or pickup<=prep:
            raise Invalid("Check preparation time and future pickup deadline.")
    return clean

def validate_id(value):
    try:
        u=UUID(value)
        if u.version!=4 or str(u)!=value:
            raise ValueError()
        return value
    except (ValueError,TypeError,AttributeError):
        raise Invalid("Invalid request reference.")

def public_record(record):
    return {k:record[k] for k in PUBLIC_KEYS if k in record}

def next_states(record):
    status,kind=record["status"],record["type"]
    common={"requested":{"reviewing","rejected","cancelled"},"reviewing":{"accepted","rejected","cancelled"}}
    if status in common:return common[status]
    if kind=="food":
        return {"accepted":{"collected","cancelled"},"collected":{"completed","cancelled"}}.get(status,set())
    if kind=="sponsor":
        return {"accepted":{"funded","cancelled"},"funded":{"completed","cancelled"}}.get(status,set())
    return {"accepted":{"completed","cancelled"}}.get(status,set())

def update_data(record,data,now=None):
    if not isinstance(data,dict):raise Invalid("Invalid update.")
    new=data.get("status")
    if not isinstance(new,str) or new not in next_states(record):
        raise Invalid("This status transition is not allowed.")
    old_version=integer(data.get("version"),"version",10000000)
    if old_version!=int(record["version"]):
        raise Invalid("Request changed. Refresh the queue.")
    allowed={"status","version","coordinatorNote"}
    patch={"status":new,"coordinatorNote":clean_text(data.get("coordinatorNote"),"coordinator note",500),"updatedAt":iso(now or utc_now()),"version":old_version+1}
    kind=record["type"]
    if kind=="food" and new=="accepted":
        allowed|={"collector","safetyReviewed"}
        if data.get("safetyReviewed") is not True:
            raise Invalid("Review food suitability and storage before acceptance.")
        if timestamp(record["pickupBy"],"pickup deadline")<=(now or utc_now()):
            raise Invalid("Pickup deadline has passed. Decline or cancel this request.")
        patch.update(safetyReviewed=True,collector=clean_text(data.get("collector"),"assigned collector"))
    if kind=="food" and new=="collected" and timestamp(record["pickupBy"],"pickup deadline")<=(now or utc_now()):
        raise Invalid("Pickup deadline has passed; cancel this request.")
    if kind=="sponsor" and new=="funded":
        allowed|={"verifiedAmount","fundingRef"}
        patch.update(verifiedAmount=integer(data.get("verifiedAmount"),"verified amount",1000000),fundingRef=clean_text(data.get("fundingRef"),"funding reference"))
    if kind in {"food","sponsor"} and new=="completed":
        allowed|={"actualMeals","distributionRef","distributionSite","verified"}
        if data.get("verified") is not True:
            raise Invalid("Distribution count must be verified.")
        ref=clean_text(data.get("distributionRef"),"distribution reference",80).upper()
        if not re.fullmatch(r"[A-Z0-9][A-Z0-9._-]{2,79}",ref):
            raise Invalid("Distribution reference must use 3–80 letters, numbers, dots, hyphens or underscores.")
        patch.update(actualMeals=integer(data.get("actualMeals"),"actual meals",100000),distributionRef=ref,distributionSite=clean_text(data.get("distributionSite"),"distribution location"),verified=True)
    if set(data)-allowed:raise Invalid("Unexpected update fields.")
    return patch

def impact_delta(record,patch):
    delta=dict(STATS)
    if patch["status"]!="completed" or record["status"] in TERMINAL:return delta
    if record["type"]=="food":
        delta["rescues"]=1;delta["meals"]=patch["actualMeals"]
    elif record["type"]=="sponsor":
        delta["drives"]=1;delta["meals"]=patch["actualMeals"]
    elif record["type"]=="student" and record.get("supportRole")=="Request support":
        delta["students"]=1
    return delta
