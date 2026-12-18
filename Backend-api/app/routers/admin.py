from typing import Any

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.admin_setting import AdminSetting
from app.models.user import User
from app.routers.auth import get_admin_user

router = APIRouter(prefix="/api/admin", tags=["Admin"])
SETTINGS_KEY = "admin_console"


class RoleConfig(BaseModel):
    id: str = Field(..., min_length=1, max_length=80)
    name: str = Field(..., min_length=1, max_length=120)
    description: str = Field(default="", max_length=500)
    permissions: list[str] = Field(default_factory=list, max_length=50)


class AdminSettingsPayload(BaseModel):
    settings: dict[str, Any]
    roles: list[RoleConfig] = Field(default_factory=list, max_length=50)


@router.get("/settings")
def get_admin_settings(
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    record = db.query(AdminSetting).filter(AdminSetting.key == SETTINGS_KEY).first()
    if record is None:
        return {"settings": {}, "roles": []}
    return record.value


@router.put("/settings")
def update_admin_settings(
    payload: AdminSettingsPayload,
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    record = db.query(AdminSetting).filter(AdminSetting.key == SETTINGS_KEY).first()
    value = payload.model_dump()
    if record is None:
        record = AdminSetting(key=SETTINGS_KEY, value=value)
        db.add(record)
    else:
        record.value = value
    db.commit()
    return value
