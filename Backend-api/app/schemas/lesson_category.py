from pydantic import BaseModel, ConfigDict, Field


class LessonCategoryCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    slug: str | None = Field(default=None, max_length=120)
    description: str = Field(default="", max_length=2000)


class LessonCategoryUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=120)
    slug: str | None = Field(default=None, max_length=120)
    description: str | None = Field(default=None, max_length=2000)


class LessonCategoryResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: str
    lesson_count: int

    model_config = ConfigDict(from_attributes=True)
