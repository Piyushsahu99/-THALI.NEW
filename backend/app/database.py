from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import ConnectionFailure
import os
from dotenv import load_dotenv

load_dotenv()

# MongoDB client
client: AsyncIOMotorClient = None
database = None


async def connect_to_mongo():
    """Connect to MongoDB"""
    global client, database
    try:
        mongodb_uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
        client = AsyncIOMotorClient(mongodb_uri)
        
        # Test connection
        await client.admin.command('ping')
        
        database_name = os.getenv("DATABASE_NAME", "aitd_events")
        database = client[database_name]
        
        print(f"✓ Connected to MongoDB: {database_name}")
    except ConnectionFailure as e:
        print(f"✗ Failed to connect to MongoDB: {e}")
        # Continue without database for demo purposes
        database = None


async def close_mongo_connection():
    """Close MongoDB connection"""
    global client
    if client:
        client.close()
        print("✓ MongoDB connection closed")


def get_database():
    """Get database instance"""
    return database


# Collections
def get_events_collection():
    """Get events collection"""
    if database:
        return database.events
    return None


def get_users_collection():
    """Get users collection"""
    if database:
        return database.users
    return None


def get_analytics_collection():
    """Get analytics collection"""
    if database:
        return database.analytics
    return None
