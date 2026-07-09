from enum import Enum

from pydantic import BaseModel, Field


class OptimizationType(str, Enum):

    VM_RIGHTSIZING = "VM Rightsizing"

    STORAGE_CLEANUP = "Storage Cleanup"

    IDLE_DISK = "Idle Disk Detection"

    ORPHANED_VOLUME = "Orphaned Volume"

    RESERVED_INSTANCE = "Reserved Instance"

    SAVINGS_PLAN = "Savings Plan"

    LOAD_BALANCER = "Load Balancer Cleanup"

    SNAPSHOTS = "Snapshot Cleanup"

    CONTAINER_RIGHTSIZING = "Container Rightsizing"

    KUBERNETES = "Kubernetes Node Optimization"


class OptimizationPriority(str, Enum):

    LOW = "Low"

    MEDIUM = "Medium"

    HIGH = "High"

    CRITICAL = "Critical"


class OptimizationRecommendation(BaseModel):

    optimization_type: OptimizationType

    title: str

    description: str

    current_configuration: str

    recommended_configuration: str

    current_monthly_cost: float = Field(..., ge=0)

    recommended_monthly_cost: float = Field(..., ge=0)

    monthly_savings: float = Field(..., ge=0)

    yearly_savings: float = Field(..., ge=0)

    confidence: int = Field(..., ge=0, le=100)

    risk: str

    priority: OptimizationPriority

    action: str