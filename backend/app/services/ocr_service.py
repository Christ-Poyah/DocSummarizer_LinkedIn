"""
OCR service for image and scanned PDF processing
"""
import io
from typing import List
from PIL import Image
import pytesseract

from app.config import TESSERACT_CMD

# Configure Tesseract path if specified
if TESSERACT_CMD:
    pytesseract.pytesseract.tesseract_cmd = TESSERACT_CMD


def extract_text_from_image(file_content: bytes) -> str:
    """
    Extract text from an image using OCR.
    
    Args:
        file_content: The image file content as bytes
        
    Returns:
        Extracted text from the image
    """
    try:
        image = Image.open(io.BytesIO(file_content))
        
        # Convert to RGB if necessary (for PNG with alpha channel)
        if image.mode in ('RGBA', 'LA', 'P'):
            image = image.convert('RGB')
        
        # Perform OCR with French language support
        text = pytesseract.image_to_string(image, lang='fra+eng')
        
        return text.strip()
        
    except pytesseract.TesseractNotFoundError:
        raise RuntimeError(
            "Tesseract OCR n'est pas installé ou n'est pas dans le PATH. "
            "Veuillez installer Tesseract: https://github.com/UB-Mannheim/tesseract/wiki"
        )
    except Exception as e:
        raise ValueError(f"Erreur OCR: {str(e)}")


def extract_text_from_pdf_images(file_content: bytes) -> str:
    """
    Extract text from a scanned PDF by converting pages to images.
    
    Args:
        file_content: The PDF file content as bytes
        
    Returns:
        Extracted text from all pages
    """
    try:
        # Try to import pdf2image
        from pdf2image import convert_from_bytes
        
        # Convert PDF pages to images
        images = convert_from_bytes(file_content, dpi=300)
        
        text_parts = []
        for i, image in enumerate(images):
            # Perform OCR on each page
            page_text = pytesseract.image_to_string(image, lang='fra+eng')
            if page_text.strip():
                text_parts.append(f"--- Page {i + 1} ---\n{page_text}")
        
        return "\n\n".join(text_parts).strip()
        
    except ImportError:
        raise RuntimeError(
            "pdf2image n'est pas installé. Installez poppler et pdf2image pour le support des PDF scannés."
        )
    except pytesseract.TesseractNotFoundError:
        raise RuntimeError(
            "Tesseract OCR n'est pas installé ou n'est pas dans le PATH."
        )
    except Exception as e:
        raise ValueError(f"Erreur lors de l'OCR du PDF: {str(e)}")


def is_image_file(filename: str) -> bool:
    """Check if a file is an image based on extension"""
    return filename.lower().endswith(('.jpg', '.jpeg', '.png'))
