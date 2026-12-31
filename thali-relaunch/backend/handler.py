"""API Gateway HTTP API Lambda entrypoint. Public DTOs never include PII."""
import base64
import json
import os
import re
from decimal import Decimal
from uuid import uuid4
from domain import Invalid, STATS, iso, utc_now, request_data, validate_id, public_record, update_data, impact_delta

def reply(code,data):
    return {"statusCode":code,"headers":{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"},"body":json.dumps(data,default=lambda x:int(x) if isinstance(x,Decimal) else str(x),ensure_ascii=False)}

def body(event):
    raw=event.get("body") or ""
    if event.get("isBase64Encoded"):
        try:raw=base64.b64decode(raw,validate=True).decode("utf-8")
        except (ValueError,UnicodeError):raise Invalid("Invalid body.")
    if not isinstance(raw,str) or len(raw.encode("utf-8"))>12000:
        raise Invalid("Request is too large.")
    try:return json.loads(raw)
    except (ValueError,TypeError):raise Invalid("Invalid JSON.")

def admin_claims(event):
    claims=event.get("requestContext",{}).get("authorizer",{}).get("jwt",{}).get("claims",{})
    raw=claims.get("cognito:groups",[])
    groups=raw if isinstance(raw,list) else re.split(r"[\s,\[\]\"']+",str(raw))
    return claims if claims.get("token_use")=="access" and "Coordinators" in groups and claims.get("sub") else None

def clean_admin(r):
    return {k:v for k,v in r.items() if k not in {"pk","queuePk","queueSk","lastActor"}}

def cursor_encode(key):
    return base64.urlsafe_b64encode(json.dumps(key,separators=(",",":")).encode()).decode().rstrip("=")

def cursor_decode(value):
    if not value or len(value)>400:raise Invalid("Invalid page cursor.")
    try:
        key=json.loads(base64.urlsafe_b64decode(value+"="*(-len(value)%4)))
        if not isinstance(key,dict) or set(key)!={"pk","queuePk","queueSk"} or key["queuePk"]!="REQUEST":raise ValueError()
        validate_id(key["pk"]);assert isinstance(key["queueSk"],str) and key["queueSk"].endswith("#"+key["pk"])
        return key
    except (ValueError,TypeError,KeyError,AssertionError):raise Invalid("Invalid page cursor.")

def dispatch(event,table,client,serializer):
    route=event.get("routeKey")
    record_id=event.get("pathParameters",{}).get("id") if event.get("pathParameters") else None
    if route=="GET /impact":
        output=table.get_item(Key={"pk":"STATS"},ConsistentRead=True).get("Item",{})
        return reply(200,{k:int(output.get(k,0)) for k in STATS})
    if route=="POST /requests":
        data=request_data(body(event));rid=str(uuid4());now=iso(utc_now())
        item={**data,"pk":rid,"id":rid,"queuePk":"REQUEST","queueSk":now+"#"+rid,"status":"requested","createdAt":now,"updatedAt":now,"version":1,"actualMeals":0}
        table.put_item(Item=item,ConditionExpression="attribute_not_exists(pk)")
        return reply(201,public_record(item))
    if route=="GET /track/{id}":
        validate_id(record_id);item=table.get_item(Key={"pk":record_id},ConsistentRead=True).get("Item")
        return reply(200,public_record(item)) if item and "id" in item else reply(404,{"error":"Reference not found."})
    if route not in {"GET /admin/requests","PATCH /admin/requests/{id}"}:
        return reply(404,{"error":"Not found."})
    claims=admin_claims(event)
    if not claims:return reply(403,{"error":"Coordinator access required."})
    if route=="GET /admin/requests":
        args={"IndexName":"RequestQueue","KeyConditionExpression":"queuePk = :request","ExpressionAttributeValues":{":request":"REQUEST"},"ScanIndexForward":False,"Limit":50}
        cursor=(event.get("queryStringParameters") or {}).get("cursor")
        if cursor:args["ExclusiveStartKey"]=cursor_decode(cursor)
        data=table.query(**args)
        return reply(200,{"items":[clean_admin(r) for r in data.get("Items",[])],"nextCursor":cursor_encode(data["LastEvaluatedKey"]) if data.get("LastEvaluatedKey") else None})
    validate_id(record_id);old=table.get_item(Key={"pk":record_id},ConsistentRead=True).get("Item")
    if not old:return reply(404,{"error":"Reference not found."})
    patch=update_data(old,body(event));patch["lastActor"]=claims["sub"]
    # One transaction guards version, records an audit event, and (only for
    # verified distribution) reserves the reference and increments totals.
    def ser(mapping):return {k:serializer.serialize(v) for k,v in mapping.items()}
    names={f"#k{i}":k for i,k in enumerate(patch)}
    values={f":v{i}":v for i,v in enumerate(patch.values())}
    names["#oldVersion"]="version";values[":oldVersion"]=int(old["version"])
    set_expr="SET "+", ".join(f"#k{i} = :v{i}" for i in range(len(patch)))
    tx=[{"Update":{"TableName":table.name,"Key":ser({"pk":record_id}),"UpdateExpression":set_expr,"ExpressionAttributeNames":names,"ExpressionAttributeValues":ser(values),"ConditionExpression":"#oldVersion = :oldVersion"}},{"Put":{"TableName":table.name,"Item":ser({"pk":f"AUDIT#{record_id}#{patch['version']}","requestId":record_id,"actor":claims["sub"],"fromStatus":old["status"],"toStatus":patch["status"],"updatedAt":patch["updatedAt"],"note":patch["coordinatorNote"]}),"ConditionExpression":"attribute_not_exists(pk)"}}]
    if "distributionRef" in patch:
        tx.append({"Put":{"TableName":table.name,"Item":ser({"pk":"DISTRIBUTION#"+patch["distributionRef"],"requestId":record_id}),"ConditionExpression":"attribute_not_exists(pk)"}})
    delta={k:v for k,v in impact_delta(old,patch).items() if v}
    if delta:
        tx.append({"Update":{"TableName":table.name,"Key":ser({"pk":"STATS"}),"UpdateExpression":"ADD "+", ".join(f"#{k} :{k}" for k in delta),"ExpressionAttributeNames":{"#"+k:k for k in delta},"ExpressionAttributeValues":ser({":"+k:v for k,v in delta.items()})}})
    client.transact_write_items(TransactItems=tx)
    return reply(200,clean_admin({**old,**patch}))

def lambda_handler(event,context):
    import boto3
    from boto3.dynamodb.types import TypeSerializer
    from botocore.exceptions import ClientError
    table=boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])
    try:
        return dispatch(event,table,boto3.client("dynamodb"),TypeSerializer())
    except Invalid as e:return reply(400,{"error":str(e)})
    except ClientError as e:
        if e.response.get("Error",{}).get("Code") in {"TransactionCanceledException","ConditionalCheckFailedException"}:
            return reply(409,{"error":"Request changed or this distribution reference is already recorded. Refresh and verify."})
        # Do not log personal data, token claims, or request bodies.
        print(json.dumps({"event":"database_error","code":e.response.get("Error",{}).get("Code","unknown"),"requestId":getattr(context,"aws_request_id","unknown")}))
        return reply(503,{"error":"Service temporarily unavailable. Try again later."})
