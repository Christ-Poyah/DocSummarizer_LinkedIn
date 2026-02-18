"""
Configuration settings for the Document Analysis API
"""
import os
from dotenv import load_dotenv

load_dotenv()

# Gemini API Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyAdeTbttcIvkcmRXCptmqY-xhc9EpQF-lQ")

# File upload settings
MAX_FILE_SIZE_MB = 10
ALLOWED_EXTENSIONS = {"pdf", "jpg", "jpeg", "png", "docx"}

# OCR settings
TESSERACT_CMD = os.getenv("TESSERACT_CMD", None)  # Set if not in PATH

# API settings
API_TITLE = "Document Analysis API"
API_VERSION = "1.0.0"
API_DESCRIPTION = "API pour l'analyse intelligente de documents"
