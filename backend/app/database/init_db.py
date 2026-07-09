from sqlalchemy import text

from app.database.database import Base, engine

# Import all models so SQLAlchemy can discover them
from app.database.models import (
    ResourceModel,
    ResourceMetricsHistoryModel,
    RecommendationModel,
    AuditLogModel,
)


def initialize_database():
    """
    Creates all database tables if they do not exist.
    """

    Base.metadata.create_all(bind=engine)

    with engine.begin() as connection:
        _add_column_if_missing(
            connection,
            "resources",
            "network_bytes_per_second",
            "FLOAT",
        )
        _add_column_if_missing(
            connection,
            "resource_metrics_history",
            "network_bytes_per_second",
            "FLOAT NOT NULL DEFAULT 0",
        )
        _add_column_if_missing(
            connection,
            "recommendations",
            "recommended_monthly_cost",
            "FLOAT",
        )
        _add_column_if_missing(
            connection,
            "recommendations",
            "updated_at",
            "DATETIME",
        )
        _add_column_if_missing(
            connection,
            "recommendations",
            "optimization_type",
            "TEXT DEFAULT 'VM Rightsizing'",
        )

        _add_column_if_missing(
            connection,
            "recommendations",
            "recommendation_title",
            "TEXT DEFAULT 'Rightsize Instance'",
        )

        _add_column_if_missing(
            connection,
            "recommendations",
            "priority",
            "TEXT DEFAULT 'Medium'",
        )
        _copy_legacy_network_values(connection)
        _backfill_recommendation_values(connection)
        _create_indexes(connection)


def _get_columns(
    connection,
    table_name: str,
):

    rows = connection.execute(
        text(f"PRAGMA table_info({table_name})")
    ).fetchall()

    return {
        row[1]
        for row in rows
    }


def _add_column_if_missing(
    connection,
    table_name: str,
    column_name: str,
    definition: str,
):

    columns = _get_columns(
        connection,
        table_name,
    )

    if column_name not in columns:
        connection.execute(
            text(
                f"ALTER TABLE {table_name} "
                f"ADD COLUMN {column_name} {definition}"
            )
        )


def _copy_legacy_network_values(connection):

    resource_columns = _get_columns(
        connection,
        "resources",
    )

    if (
        "network_percent" in resource_columns
        and "network_bytes_per_second" in resource_columns
    ):
        connection.execute(
            text(
                "UPDATE resources "
                "SET network_bytes_per_second = COALESCE(network_bytes_per_second, network_percent, 0)"
            )
        )

    history_columns = _get_columns(
        connection,
        "resource_metrics_history",
    )

    if (
        "network_percent" in history_columns
        and "network_bytes_per_second" in history_columns
    ):
        connection.execute(
            text(
                "UPDATE resource_metrics_history "
                "SET network_bytes_per_second = COALESCE(network_bytes_per_second, network_percent, 0)"
            )
        )


def _backfill_recommendation_values(connection):

    connection.execute(
        text(
            "UPDATE recommendations "
            "SET recommended_monthly_cost = ("
            "SELECT MAX(resources.monthly_cost - recommendations.monthly_savings, 0) "
            "FROM resources "
            "WHERE resources.id = recommendations.resource_id"
            ") "
            "WHERE recommended_monthly_cost IS NULL"
        )
    )

    connection.execute(
        text(
            "UPDATE recommendations "
            "SET updated_at = COALESCE(updated_at, created_at, CURRENT_TIMESTAMP)"
        )
    )

    connection.execute(
        text(
            "UPDATE recommendations "
            "SET optimization_type = COALESCE(optimization_type, 'VM Rightsizing')"
        )
    )

    connection.execute(
        text(
            "UPDATE recommendations "
            "SET recommendation_title = COALESCE(recommendation_title, 'Rightsize Instance')"
        )
    )

    connection.execute(
        text(
            "UPDATE recommendations "
            "SET priority = COALESCE(priority, 'Medium')"
        )
    )


def _create_indexes(connection):

    index_statements = [
        "CREATE INDEX IF NOT EXISTS ix_resources_prometheus_instance "
        "ON resources (prometheus_instance)",
        "CREATE INDEX IF NOT EXISTS ix_resource_metrics_history_resource_id "
        "ON resource_metrics_history (resource_id)",
        "CREATE INDEX IF NOT EXISTS ix_resource_metrics_history_collected_at "
        "ON resource_metrics_history (collected_at)",
        "CREATE INDEX IF NOT EXISTS ix_recommendations_resource_id "
        "ON recommendations (resource_id)",
        "CREATE INDEX IF NOT EXISTS ix_recommendations_status "
        "ON recommendations (status)",
        "CREATE INDEX IF NOT EXISTS ix_recommendations_created_at "
        "ON recommendations (created_at)",
    ]

    for statement in index_statements:
        connection.execute(
            text(statement)
        )
