from pydantic import BaseModel


class Resource(BaseModel):
    provider: str
    instance_type: str

    vcpu: int
    ram_gb: int

    cpu_percent: float
    ram_percent: float
    disk_percent: float
    network_percent: float

    monthly_cost: float