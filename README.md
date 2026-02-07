# DocAnalyze - Application d'Analyse Intelligente de Documents

Application web professionnelle permettant d'uploader un document (PDF ou image) pour obtenir un résumé structuré, des points clés et des informations extraites automatiquement via l'IA.

## 🚀 Fonctionnalités

- **Upload de documents** : Glisser-déposer ou sélection de fichiers (PDF, JPG, PNG)
- **Extraction de texte** : PDF textuels et images via OCR
- **Analyse IA** : Résumé automatique, points clés, informations structurées
- **Détection intelligente** : Identification du type de document (contrat, facture, rapport, cours)
- **Interface moderne** : Design professionnel, responsive, glassmorphisme

## 📁 Structure du Projet

```
01/
├── frontend/           # Application React + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── DocumentUpload.jsx
│   │   │   ├── DocumentPreview.jsx
│   │   │   ├── AnalysisResults.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/            # API FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── services/
│   │   │   ├── pdf_service.py
│   │   │   ├── ocr_service.py
│   │   │   └── ai_service.py
│   │   └── models/
│   │       └── schemas.py
│   └── requirements.txt
│
└── README.md
```

## ⚙️ Prérequis

- **Node.js** 18+
- **Python** 3.9+
- **Tesseract OCR** (pour le traitement des images)
  - Windows: [Télécharger ici](https://github.com/UB-Mannheim/tesseract/wiki)

## 🛠️ Installation

### Backend

```bash
cd backend
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
```

## 🚀 Lancement

### 1. Démarrer le backend (port 8000)

```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

### 2. Démarrer le frontend (port 5173)

```bash
cd frontend
npm run dev
```

### 3. Accéder à l'application

Ouvrir http://localhost:5173

## 📡 API Endpoints

### `POST /api/analyze`

Upload et analyse un document.

**Request:**
- `Content-Type: multipart/form-data`
- `file`: Fichier PDF, JPG ou PNG (max 10MB)

**Response:**
```json
{
  "document_type": "contrat|facture|rapport|cours|autre",
  "summary": "Résumé du document...",
  "key_points": ["Point 1", "Point 2"],
  "extracted_info": { ... },
  "raw_text_length": 1234
}
```

## 🎨 Stack Technique

- **Frontend**: React 18, Vite 5, Tailwind CSS 3
- **Backend**: FastAPI, Python 3.9+
- **PDF**: PyPDF2
- **OCR**: Tesseract (pytesseract)
- **IA**: Google Gemini (gemini-1.5-flash)

## 🔮 Améliorations Futures (SaaS)

1. **Authentification** : JWT + OAuth (Google/Microsoft)
2. **Historique** : Stockage des analyses en base de données
3. **Export** : Téléchargement PDF des résultats
4. **Multi-langue** : Support OCR multilingue
5. **API Rate Limiting** : Quotas par utilisateur
6. **Webhooks** : Notifications asynchrones
