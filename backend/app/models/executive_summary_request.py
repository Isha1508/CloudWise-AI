from typing import List

from pydantic import BaseModel

from app.models.resource import Resource


class ExecutiveSummaryRequest(BaseModel):
    resources: List[Resource]
    policy_name: str = "Balanced"