"""Educational, non-diagnostic content for each lesion class."""

from __future__ import annotations

DISCLAIMER = (
    "This tool is an AI research demo and NOT a medical device. It does not "
    "provide a diagnosis. Always consult a qualified dermatologist."
)

# code -> metadata. `risk`: Benign | Pre-malignant | Malignant
DISEASE_INFO = {
    "akiec": {
        "name": "Actinic Keratoses / Bowen's Disease",
        "short": "Actinic Keratoses",
        "risk": "Pre-malignant",
        "description": (
            "Rough, scaly patches caused by years of sun exposure. "
            "Considered pre-cancerous and can progress to squamous "
            "cell carcinoma if left untreated."
        ),
        "recommendation": "Have it evaluated by a dermatologist and practice sun protection.",
    },
    "bcc": {
        "name": "Basal Cell Carcinoma",
        "short": "Basal Cell Carcinoma",
        "risk": "Malignant",
        "description": (
            "The most common form of skin cancer. It grows locally "
            "and rarely spreads, but should be treated promptly."
        ),
        "recommendation": "Seek a prompt dermatologist referral for evaluation and treatment.",
    },
    "bkl": {
        "name": "Benign Keratosis-like Lesions",
        "short": "Benign Keratosis",
        "risk": "Benign",
        "description": (
            "Non-cancerous growths such as seborrheic keratoses and "
            "solar lentigines. Harmless but can resemble other lesions."
        ),
        "recommendation": "Usually no treatment needed; monitor for changes.",
    },
    "df": {
        "name": "Dermatofibroma",
        "short": "Dermatofibroma",
        "risk": "Benign",
        "description": "A common, harmless fibrous nodule in the skin.",
        "recommendation": "Typically no treatment needed; see a clinician if it changes.",
    },
    "mel": {
        "name": "Melanoma",
        "short": "Melanoma",
        "risk": "Malignant",
        "description": (
            "The most dangerous form of skin cancer. It can spread if "
            "not caught early, so timely evaluation is critical. Watch "
            "for the ABCDE signs."
        ),
        "recommendation": "Seek urgent dermatologist evaluation - do not delay.",
    },
    "nv": {
        "name": "Melanocytic Nevi",
        "short": "Melanocytic Nevi",
        "risk": "Benign",
        "description": (
            "Common moles, usually harmless. Watch for changes over " "time (ABCDE rule)."
        ),
        "recommendation": "Routine monitoring; consult a clinician if a mole evolves.",
    },
    "vasc": {
        "name": "Vascular Lesions",
        "short": "Vascular Lesions",
        "risk": "Benign",
        "description": "Benign lesions of blood vessels such as angiomas and hemangiomas.",
        "recommendation": "Usually no treatment needed; consult if it bleeds or changes.",
    },
}
