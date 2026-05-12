from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    # JWT
    secret_key: str = "supersecretkey_change_in_production"
    algorithm: str = "HS256"
    access_token_expire_seconds: int = 300
    refresh_token_expire_seconds: int = 86400  # 24 hours

    # Demo credentials (in a real app these would come from a database)
    demo_username: str = "admin"
    demo_password: str = "admin123"


settings = Settings()
