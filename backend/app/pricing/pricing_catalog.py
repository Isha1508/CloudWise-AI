import json
from pathlib import Path


CATALOG_DIR = Path(__file__).parent / "catalogs"


def load_catalog(filename: str):

    with open(CATALOG_DIR / filename, "r") as file:
        return json.load(file)


AWS_PRICING = load_catalog("aws.json")