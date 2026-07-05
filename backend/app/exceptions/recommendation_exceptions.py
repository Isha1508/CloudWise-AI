class RecommendationException(Exception):
    """
    Base exception for all recommendation-related errors.
    """

    def __init__(self, message: str):
        self.message = message
        super().__init__(message)


class UnsupportedCloudProviderException(RecommendationException):
    """
    Raised when an unsupported cloud provider is requested.
    """
    pass


class NoSuitableInstanceException(RecommendationException):
    """
    Raised when no matching instance configuration is found.
    """
    pass


class InvalidPolicyException(RecommendationException):
    """
    Raised when an invalid optimization policy is supplied.
    """
    pass


class PricingCatalogException(RecommendationException):
    """
    Raised when pricing data cannot be retrieved.
    """
    pass


class MetricsUnavailableException(RecommendationException):
    """
    Raised when monitoring metrics are unavailable.
    """
    pass