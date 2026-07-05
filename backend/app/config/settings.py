class OptimizationPolicy:

    POLICIES = {

        "Aggressive": {

            "buffer_percent": 10,

            "cpu_underutilized": 15,

            "ram_underutilized": 20,

            "cpu_critical": 90,

            "ram_critical": 90,

            "require_approval": True,

            "auto_execute": False
        },

        "Balanced": {

            "buffer_percent": 30,

            "cpu_underutilized": 20,

            "ram_underutilized": 30,

            "cpu_critical": 85,

            "ram_critical": 85,

            "require_approval": True,

            "auto_execute": False
        },

        "Conservative": {

            "buffer_percent": 50,

            "cpu_underutilized": 30,

            "ram_underutilized": 40,

            "cpu_critical": 75,

            "ram_critical": 75,

            "require_approval": True,

            "auto_execute": False
        }

    }


class ResourceDiscoveryConfig:

    DEFAULT_RESOURCE = {

        "provider": "aws",

        "instance_type": "t3.xlarge",

        "vcpu": 4,

        "ram_gb": 16,

        "monthly_cost": 9300,

    }

    RESOURCE_MAPPINGS = {}

    @classmethod
    def get_resource_config(
        cls,
        instance: str,
        job: str | None = None,
    ):

        return (
            cls.RESOURCE_MAPPINGS.get(instance)
            or cls.RESOURCE_MAPPINGS.get(job)
            or cls.DEFAULT_RESOURCE
        )
