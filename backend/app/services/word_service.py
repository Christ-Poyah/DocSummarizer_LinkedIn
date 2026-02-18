"""
Word document text extraction service
"""
import io
from docx import Document

def extract_text_from_docx(file_content: bytes) -> str:
    """
    Extract text from a Word (.docx) file.
    
    Args:
        file_content: The Word file content as bytes
        
    Returns:
        Extracted text from the document
    """
    try:
        docx_file = io.BytesIO(file_content)
        doc = Document(docx_file)
        
        text_parts = []
        for paragraph in doc.paragraphs:
            if paragraph.text.strip():
                text_parts.append(paragraph.text)
        
        # Also extract text from tables
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    if cell.text.strip():
                        text_parts.append(cell.text)
        
        return "\n".join(text_parts).strip()
        
    except Exception as e:
        raise ValueError(f"Erreur lors de l'extraction du fichier Word: {str(e)}")

def is_docx_file(filename: str) -> bool:
    """Check if a file is a Word document based on extension"""
    return filename.lower().endswith('.docx')
