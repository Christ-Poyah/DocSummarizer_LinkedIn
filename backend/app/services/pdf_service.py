"""
PDF text extraction service
"""
import io
from typing import Tuple
from PyPDF2 import PdfReader


def extract_text_from_pdf(file_content: bytes) -> Tuple[str, bool]:
    """
    Extract text from a PDF file.
    
    Args:
        file_content: The PDF file content as bytes
        
    Returns:
        Tuple of (extracted_text, is_scanned)
        is_scanned is True if the PDF appears to be a scanned document
    """
    try:
        pdf_file = io.BytesIO(file_content)
        reader = PdfReader(pdf_file)
        
        text_parts = []
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text_parts.append(page_text)
        
        full_text = "\n".join(text_parts).strip()
        
        # Check if PDF is likely scanned (very little extractable text)
        # A scanned PDF typically has few or no characters per page
        avg_chars_per_page = len(full_text) / max(len(reader.pages), 1)
        is_scanned = avg_chars_per_page < 50  # Threshold for scanned detection
        
        return full_text, is_scanned
        
    except Exception as e:
        raise ValueError(f"Erreur lors de l'extraction du PDF: {str(e)}")


def is_pdf_file(filename: str) -> bool:
    """Check if a file is a PDF based on extension"""
    return filename.lower().endswith('.pdf')
