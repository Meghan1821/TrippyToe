import pytest

from backend import gemini


@pytest.fixture(autouse=True)
def no_waiting(monkeypatch):
    monkeypatch.setattr(gemini, "BREATHER", 0)
