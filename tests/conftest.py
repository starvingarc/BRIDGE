"""Optional sharding, so CI can split the suite across machines."""

import pytest


def pytest_addoption(parser):
    parser.addoption("--shard", metavar="I/N", help="run only every N-th test, starting at the I-th")


def pytest_collection_modifyitems(config, items):
    shard = config.getoption("--shard")
    if not shard:
        return
    try:
        index, total = map(int, shard.split("/"))
    except ValueError:
        raise pytest.UsageError("--shard must look like 1/8") from None
    if not 1 <= index <= total:
        raise pytest.UsageError("--shard index must be between 1 and the number of shards")
    config.hook.pytest_deselected(items=[item for i, item in enumerate(items) if i % total != index - 1])
    items[:] = items[index - 1::total]
