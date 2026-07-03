from app.models.resource import Resource


class UsageCalculator:

    @staticmethod
    def calculate(resource: Resource):

        actual_cpu = resource.vcpu * (resource.cpu_percent / 100)

        actual_ram = resource.ram_gb * (resource.ram_percent / 100)

        return actual_cpu, actual_ram