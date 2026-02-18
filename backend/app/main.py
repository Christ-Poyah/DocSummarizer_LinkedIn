"""
FastAPI main application entry point
Document Analysis API
"""
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import (
    API_TITLE, 
    API_VERSION, 
    API_DESCRIPTION,
    MAX_FILE_SIZE_MB,
    ALLOWED_EXTENSIONS
)
from app.models.schemas import AnalysisResponse, ErrorResponse
from app.services.pdf_service import extract_text_from_pdf, is_pdf_file
from app.services.ocr_service import extract_text_from_image, extract_text_from_pdf_images, is_image_file
from app.services.word_service import extract_text_from_docx, is_docx_file
from app.services.ai_service import analyze_document

# Initialize FastAPI app
app = FastAPI(
    title=API_TITLE,
    version=API_VERSION,
    description=API_DESCRIPTION,
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_file_extension(filename: str) -> str:
    """Extract file extension from filename"""
    return filename.rsplit('.', 1)[-1].lower() if '.' in filename else ''


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "ok",
        "message": "Document Analysis API is running",
        "version": API_VERSION
    }


@app.get("/api/health")
async def health_check():
    """API health check"""
    return {"status": "healthy"}


@app.post(
    "/api/analyze",
    response_model=AnalysisResponse,
    responses={
        400: {"model": ErrorResponse, "description": "Invalid file"},
        422: {"model": ErrorResponse, "description": "Processing error"},
        500: {"model": ErrorResponse, "description": "Server error"}
    },
    summary="Analyze a document",
    description="Upload a PDF or image file for AI-powered analysis"
)
async def analyze_file(file: UploadFile = File(...)):
    """
    Analyze an uploaded document.
    
    - **file**: PDF, JPG, or PNG file to analyze
    
    Returns structured analysis including:
    - Document type detection
    - Summary
    - Key points
    - Extracted information based on document type
    """
    # Validate file extension
    extension = get_file_extension(file.filename or "")
    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Format de fichier non supporté: .{extension}. Formats acceptés: PDF, JPG, PNG, DOCX"
        )
    
    # Read file content
    try:
        content = await file.read()
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Erreur lors de la lecture du fichier: {str(e)}"
        )
    
    # Check file size
    file_size_mb = len(content) / (1024 * 1024)
    if file_size_mb > MAX_FILE_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"Fichier trop volumineux ({file_size_mb:.1f}MB). Maximum: {MAX_FILE_SIZE_MB}MB"
        )
    
    # Extract text based on file type
    extracted_text = ""
    
    try:
        if is_pdf_file(file.filename or ""):
            # Try PDF text extraction first
            text, is_scanned = extract_text_from_pdf(content)
            
            if is_scanned or not text.strip():
                # PDF is scanned, use OCR
                try:
                    extracted_text = extract_text_from_pdf_images(content)
                except RuntimeError as e:
                    # Poppler not installed, return helpful error
                    raise HTTPException(
                        status_code=422,
                        detail=str(e)
                    )
            else:
                extracted_text = text
                
        elif is_image_file(file.filename or ""):
            # Use OCR for images
            extracted_text = extract_text_from_image(content)
        elif is_docx_file(file.filename or ""):
            # Extract text from Word
            extracted_text = extract_text_from_docx(content)
        else:
            raise HTTPException(
                status_code=400,
                detail="Type de fichier non reconnu"
            )
            
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erreur lors de l'extraction du texte: {str(e)}"
        )
    
    # Check if we got any text
    if not extracted_text or len(extracted_text.strip()) < 10:
        raise HTTPException(
            status_code=422,
            detail="Impossible d'extraire du texte du document. Le fichier est peut-être vide ou illisible."
        )
    
    # Analyze with AI
    try:
        analysis_result = analyze_document(extracted_text)
        return AnalysisResponse(**analysis_result)
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erreur lors de l'analyse IA: {str(e)}"
        )


# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    return JSONResponse(
        status_code=500,
        content={"detail": "Une erreur interne est survenue"}
    )
