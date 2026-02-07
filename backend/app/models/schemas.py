"""
Pydantic schemas for request/response validation
"""
from pydantic import BaseModel
from typing import Dict, List, Optional, Any


class AnalysisResponse(BaseModel):
    """Response model for document analysis"""
    document_type: str
    summary: str
    key_points: List[str]
    extracted_info: Dict[str, Any]
    raw_text_length: int


class ErrorResponse(BaseModel):
    """Error response model"""
    detail: str
    error_code: Optional[str] = None
