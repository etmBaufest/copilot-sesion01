from fastapi import FastAPI

from app.routes.auth import router as auth_router

app = FastAPI(
    title="JWT Authentication API",
    description="FastAPI service that demonstrates JWT-based authentication.",
    version="0.1.0",
)

app.include_router(auth_router)


@app.get("/health", tags=["health"])
def health():
    """Liveness probe."""
    return {"status": "ok"}
