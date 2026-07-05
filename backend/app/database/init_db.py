from app.database.database import Base, engine

# Import all models so SQLAlchemy can discover them
from app.database.models import (
    ResourceModel,
    RecommendationModel,
    AuditLogModel,
)


def initialize_database():
    """
    Creates all database tables if they do not exist.
    """

    Base.metadata.create_all(bind=engine)