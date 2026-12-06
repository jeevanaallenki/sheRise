from fastapi import APIRouter, Depends, status
from fastapi.responses import JSONResponse
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.dependencies import get_db

router = APIRouter(prefix="/api/health", tags=["Health"])


@router.get("")
def health_check():
    """Verify that the backend service is running."""
    return {
        "status": "ok",
        "message": "Backend is running",
    }


@router.get("/db")
def database_health_check(db: Session = Depends(get_db)):
    """Verify PostgreSQL connectivity with a lightweight query."""
    try:
        db.execute(text("SELECT 1"))
        return {
            "status": "ok",
            "database": "connected",
        }
    except Exception:
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={
                "status": "error",
                "database": "unavailable",
            },
        )
