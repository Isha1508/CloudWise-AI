from typing import List

from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.resource_service import ResourceService
from app.database.models import ResourceModel


router = APIRouter(
    prefix="/resources",
    tags=["Resources"],
)

resource_service = ResourceService()


@router.get(
    "/",
    response_model=None,
)
def get_resources(
    db: Session = Depends(get_db),
):

    resources = resource_service.synchronize_resources(
        db
    )

    return resources


@router.get("/{resource_id}")
def get_resource(
    resource_id: int,
    db: Session = Depends(get_db),
):

    return resource_service.get_resource(
        db,
        resource_id,
    )