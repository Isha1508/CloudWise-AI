from typing import List

from app.config.logging_config import logger


class MetricsParser:
    """
    Converts Prometheus responses into simple float lists.
    """

    @staticmethod
    def parse(result) -> List[float]:

        if not result:

            logger.warning(
                "No Prometheus metrics returned."
            )

            return []

        values = []

        try:

            for sample in result:

                for timestamp, value in sample["values"]:

                    values.append(float(value))

            logger.info(
                f"Parsed {len(values)} metric values."
            )

            return values

        except Exception as exc:

            logger.exception(
                "Unable to parse Prometheus metrics."
            )

            return []