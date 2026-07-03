from app.config.settings import OptimizationPolicy


class BufferCalculator:

    @staticmethod
    def apply(actual_cpu, actual_ram, policy_name):

        policy = OptimizationPolicy.POLICIES[policy_name]

        buffer = policy["buffer_percent"]

        required_cpu = actual_cpu * (1 + buffer / 100)

        required_ram = actual_ram * (1 + buffer / 100)

        return required_cpu, required_ram