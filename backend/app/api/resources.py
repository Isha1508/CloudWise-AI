from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.resource_service import ResourceService
from app.models.resource import Resource

router = APIRouter(
    prefix="/resources",
    tags=["Resources"],
)

resource_service = ResourceService()


@router.get(
    "/",
    response_model=List[Resource],
)
def get_resources(
    db: Session = Depends(get_db),
):
    resources = resource_service.synchronize_resources(db)

    return [
        ResourceService.to_resource_model(resource)
        for resource in resources
    ]


@router.get(
    "/{resource_id}",
    response_model=Resource,
)
def get_resource(
    resource_id: int,
    db: Session = Depends(get_db),
):
    resource = resource_service.get_resource(
        db,
        resource_id,
    )

    return ResourceService.to_resource_model(
        resource
    )