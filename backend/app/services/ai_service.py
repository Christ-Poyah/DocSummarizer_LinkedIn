"""
AI service for document analysis using Google Gemini
"""
import json
import re
from typing import Dict, Any
import google.generativeai as genai

from app.config import GEMINI_API_KEY

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY)

# System prompt for document analysis
ANALYSIS_PROMPT = """Tu es un assistant expert en analyse de documents professionnels.
Analyse le texte du document fourni et retourne une réponse JSON structurée.

INSTRUCTIONS:
1. Identifie le type de document parmi: contrat, facture, rapport, cours, autre
2. Rédige un résumé clair et professionnel (3-5 phrases)
3. Extrais les 5-8 points clés les plus importants
4. Selon le type de document, extrais les informations pertinentes:

Pour un CONTRAT:
- parties: noms des parties impliquées
- date_signature: date de signature
- duree: durée du contrat
- clauses_importantes: liste des clauses clés
- obligations: obligations principales

Pour une FACTURE:
- fournisseur: nom du fournisseur
- client: nom du client
- numero_facture: numéro de facture
- date_facture: date d'émission
- date_echeance: date d'échéance
- montant_ht: montant HT
- montant_ttc: montant TTC
- articles: liste des articles/services

Pour un RAPPORT:
- titre: titre du rapport
- auteur: auteur(s)
- date: date du rapport
- conclusions: conclusions principales
- recommandations: recommandations

Pour un COURS:
- matiere: matière/sujet
- niveau: niveau d'étude
- notions_cles: notions importantes à retenir
- definitions: définitions clés
- formules: formules importantes (si applicable)

Pour AUTRE:
- type_detecte: type supposé du document
- elements_importants: éléments importants identifiés

RETOURNE UNIQUEMENT UN JSON VALIDE avec cette structure exacte:
{
  "document_type": "contrat|facture|rapport|cours|autre",
  "summary": "Résumé du document...",
  "key_points": ["Point 1", "Point 2", ...],
  "extracted_info": { ... informations selon le type ... }
}

TEXTE DU DOCUMENT À ANALYSER:
"""


def analyze_document(text: str) -> Dict[str, Any]:
    """
    Analyze a document using Gemini AI.
    
    Args:
        text: The extracted text from the document
        
    Returns:
        Dictionary containing analysis results
    """
    if not text or len(text.strip()) < 10:
        raise ValueError("Le texte extrait est trop court pour être analysé")
    
    try:
        # Initialize Gemini model
        model = genai.GenerativeModel('gemini-2.5-flash')
        
        # Truncate text if too long (Gemini has token limits)
        max_chars = 30000
        if len(text) > max_chars:
            text = text[:max_chars] + "\n\n[... texte tronqué ...]"
        
        # Generate analysis
        prompt = ANALYSIS_PROMPT + text
        response = model.generate_content(prompt)
        
        # Parse the response
        response_text = response.text.strip()
        
        # Extract JSON from response (handle potential markdown code blocks)
        json_match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', response_text)
        if json_match:
            json_str = json_match.group(1)
        else:
            # Try to find JSON object directly
            json_match = re.search(r'\{[\s\S]*\}', response_text)
            if json_match:
                json_str = json_match.group(0)
            else:
                raise ValueError("L'IA n'a pas retourné un JSON valide")
        
        # Parse JSON
        result = json.loads(json_str)
        
        # Validate required fields
        required_fields = ['document_type', 'summary', 'key_points', 'extracted_info']
        for field in required_fields:
            if field not in result:
                result[field] = "" if field != 'key_points' else []
        
        # Add text length info
        result['raw_text_length'] = len(text)
        
        return result
        
    except json.JSONDecodeError as e:
        raise ValueError(f"Erreur de parsing JSON: {str(e)}")
    except Exception as e:
        raise RuntimeError(f"Erreur lors de l'analyse IA: {str(e)}")
