"""Structured logging setup for the QG-TRACK API."""

import logging
import sys


def configure_logging(debug: bool = True) -> None:
    """Configure root and uvicorn-compatible application logging."""
    level = logging.DEBUG if debug else logging.INFO
    formatter = logging.Formatter(
        fmt="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S",
    )

    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(formatter)

    root_logger = logging.getLogger()
    root_logger.setLevel(level)

    if not any(isinstance(existing, logging.StreamHandler) for existing in root_logger.handlers):
        root_logger.addHandler(handler)
    else:
        for existing in root_logger.handlers:
            existing.setFormatter(formatter)

    # Reduce noise from watchfiles in dev mode
    logging.getLogger("watchfiles").setLevel(logging.WARNING)
