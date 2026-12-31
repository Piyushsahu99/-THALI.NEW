import json
import os
import sys
import unittest
from datetime import datetime, timezone, timedelta
from decimal import Decimal
from uuid import uuid4

sys.path.insert(0,os.path.join(os.path.dirname(__file__),"..","backend"))
from domain import *
from handler import admin_claims, cursor_decode, cursor_encode, dispatch

NOW=datetime(2026,12,31,4,tzinfo=timezone.utc)
def food():
    return dict(type="food",name="Test donor",phone="9999999999",city="Kanpur",consent=True,source="Restaurant",organisation="Test kitchen",foodType="Vegetarian",foodDescription="Dal and rice",estimatedMeals=20,preparedAt=iso(NOW-timedelta(minutes=20)),pickupBy=iso(NOW+timedelta(hours=1)),storage="Hot holding",address="Test address",untouched=True,safe=True)
def sponsor():
    return dict(type="sponsor",name="Test",phone="8888888888",city="Kanpur",consent=True,drive="Hospital surroundings",amount=1000)
def record(kind,status,**kw):
    return dict(id=str(uuid4()),type=kind,status=status,version=1,**kw)
def patch(status,**kw):
    return {"status":status,"version":1,"coordinatorNote":"Test review",**kw}
def claims(groups="Coordinators",token_use="access"):
    return {"requestContext":{"authorizer":{"jwt":{"claims":{"sub":"test-coordinator","token_use":token_use,"cognito:groups":groups}}}}}

class DomainTests(unittest.TestCase):
    def test_valid_food(self): self.assertEqual(request_data(food(),NOW)["estimatedMeals"],20)
    def test_bad_food_time(self):
        for key,val in [("preparedAt",iso(NOW+timedelta(minutes=1))),("pickupBy",iso(NOW-timedelta(minutes=1)))]:
            with self.subTest(key=key),self.assertRaises(Invalid):request_data({**food(),key:val},NOW)
    def test_unconfirmed_food(self):
        with self.assertRaises(Invalid):request_data({**food(),"safe":False},NOW)
    def test_no_untrusted_status(self):
        with self.assertRaises(Invalid):request_data({**food(),"status":"completed"},NOW)
    def test_not_float_bool(self):
        for val in [True,1.5,"100",-1,100001]:
            with self.subTest(val=val),self.assertRaises(Invalid):request_data({**food(),"estimatedMeals":val},NOW)
    def test_sponsor_not_actual_meals(self):
        s=request_data(sponsor(),NOW);self.assertNotIn("actualMeals",s)
        r=record("sponsor","requested")
        self.assertEqual(impact_delta(r,update_data(r,patch("reviewing"),NOW)),STATS)
    def test_public_redaction(self):
        r=record("food","requested",phone="9999999999",address="Private",name="Person",actualMeals=0)
        self.assertEqual(set(public_record(r)),{"id","type","status","actualMeals"})
    def test_food_accept_requires_safety(self):
        r=record("food","reviewing",pickupBy=iso(NOW+timedelta(hours=1)))
        with self.assertRaises(Invalid):update_data(r,patch("accepted"),NOW)
        self.assertTrue(update_data(r,patch("accepted",collector="Coordinator",safetyReviewed=True),NOW)["safetyReviewed"])
    def test_food_deadline(self):
        r=record("food","reviewing",pickupBy=iso(NOW-timedelta(seconds=1)))
        with self.assertRaises(Invalid):update_data(r,patch("accepted",collector="Coordinator",safetyReviewed=True),NOW)
    def test_food_completed_only_after_collection(self):
        with self.assertRaises(Invalid):update_data(record("food","accepted"),patch("completed"),NOW)
    def test_verified_delivery(self):
        r=record("food","collected")
        p=update_data(r,patch("completed",actualMeals=17,distributionRef="drive-1",distributionSite="Community",verified=True),NOW)
        self.assertEqual(p["distributionRef"],"DRIVE-1")
        self.assertEqual(impact_delta(r,p),{"meals":17,"rescues":1,"drives":0,"students":0})
    def test_no_duplicate_closed_transition(self):
        with self.assertRaises(Invalid):update_data(record("food","completed"),patch("completed"),NOW)
    def test_pledge_requires_funding(self):
        r=record("sponsor","accepted")
        with self.assertRaises(Invalid):update_data(r,patch("completed"),NOW)
        with self.assertRaises(Invalid):update_data(r,patch("funded",verifiedAmount=100),NOW)
        self.assertEqual(update_data(r,patch("funded",verifiedAmount=100,fundingRef="test"),NOW)["verifiedAmount"],100)
    def test_sponsor_actual_only(self):
        r=record("sponsor","funded")
        p=update_data(r,patch("completed",actualMeals=12,distributionRef="DRIVE-2",distributionSite="Community",verified=True),NOW)
        self.assertEqual(impact_delta(r,p),{"meals":12,"rescues":0,"drives":1,"students":0})
    def test_student_support_only_requests(self):
        for role,expected in [("Request support",1),("Offer support",0)]:
            r=record("student","accepted",supportRole=role)
            self.assertEqual(impact_delta(r,update_data(r,patch("completed"),NOW))["students"],expected)
    def test_version(self):
        with self.assertRaises(Invalid):update_data(record("contact","accepted"),{**patch("completed"),"version":2},NOW)
    def test_admin_authorization(self):
        self.assertIsNone(admin_claims({}))
        self.assertIsNone(admin_claims(claims("Other")))
        self.assertIsNone(admin_claims(claims("Coordinators","id")))
        self.assertIsNotNone(admin_claims(claims("[Coordinators]")))
        self.assertIsNotNone(admin_claims(claims(["Coordinators"])))
    def test_cursor(self):
        rid=str(uuid4());key={"pk":rid,"queuePk":"REQUEST","queueSk":iso(NOW)+"#"+rid}
        self.assertEqual(cursor_decode(cursor_encode(key)),key)
        with self.assertRaises(Invalid):cursor_decode(cursor_encode({"pk":"STATS"}))

class FakeTable:
    name="fake-table"
    def __init__(self,item=None):self.item=item;self.saved=None
    def get_item(self,**kwargs):return {"Item":self.item} if self.item else {}
    def put_item(self,**kwargs):self.saved=kwargs
class FakeClient:
    def transact_write_items(self,**kwargs):self.tx=kwargs["TransactItems"]
class FakeSerializer:
    def serialize(self,v):return v
class ApiTests(unittest.TestCase):
    def test_public_tracking_redacted(self):
        r=record("food","collected",name="Private",phone="9999999999",address="Private",estimatedMeals=20)
        response=dispatch({"routeKey":"GET /track/{id}","pathParameters":{"id":r["id"]}},FakeTable(r),None,None)
        self.assertEqual(response["statusCode"],200)
        self.assertNotIn("Private",response["body"])
    def test_admin_guard(self):
        response=dispatch({"routeKey":"GET /admin/requests"},FakeTable(),None,None)
        self.assertEqual(response["statusCode"],403)
    def test_intake_writes_only_valid_record(self):
        d=food();now=utc_now();d["preparedAt"]=iso(now-timedelta(minutes=10));d["pickupBy"]=iso(now+timedelta(minutes=30))
        table=FakeTable();res=dispatch({"routeKey":"POST /requests","body":json.dumps(d)},table,None,None)
        self.assertEqual(res["statusCode"],201);self.assertEqual(table.saved["Item"]["status"],"requested")
        self.assertNotIn("phone",json.loads(res["body"]))
    def test_transaction_has_dedup_audit_and_stats(self):
        r=record("food","collected");table=FakeTable(r);client=FakeClient()
        e={**claims(),"routeKey":"PATCH /admin/requests/{id}","pathParameters":{"id":r["id"]},"body":json.dumps(patch("completed",actualMeals=15,distributionRef="unique-1",distributionSite="Community",verified=True))}
        response=dispatch(e,table,client,FakeSerializer());self.assertEqual(response["statusCode"],200)
        self.assertEqual(len(client.tx),4)
        self.assertEqual(client.tx[2]["Put"]["Item"]["pk"],"DISTRIBUTION#UNIQUE-1")
        self.assertEqual(client.tx[3]["Update"]["ExpressionAttributeValues"][":meals"],15)
        self.assertIn("ConditionExpression",client.tx[0]["Update"])
    def test_impact_no_private_details(self):
        r={"pk":"STATS","meals":Decimal(30),"students":Decimal(1),"name":"Secret"}
        self.assertEqual(json.loads(dispatch({"routeKey":"GET /impact"},FakeTable(r),None,None)["body"]),{"meals":30,"rescues":0,"drives":0,"students":1})
if __name__=='__main__':unittest.main()
