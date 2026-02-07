# Document Analysis API - Backend

## Installation

```bash
cd backend
pip install -r requirements.txt
```

## Prérequis

- Python 3.9+
- Tesseract OCR installé sur le système
  - Windows: https://github.com/UB-Mannheim/tesseract/wiki

## Lancement

```bash
uvicorn app.main:app --reload --port 8000
```

## API Documentation

Accéder à `/docs` pour la documentation Swagger interactive.
