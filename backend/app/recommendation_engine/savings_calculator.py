class SavingsCalculator:

    @staticmethod
    def calculate(current_cost, recommended_cost):

        monthly = current_cost - recommended_cost

        yearly = monthly * 12

        return monthly, yearly