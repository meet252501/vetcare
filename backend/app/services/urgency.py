from typing import List

EMERGENCY_KEYWORDS = [
    "difficulty breathing", "choking", "seizure", "seizures", "unable to stand", 
    "collapse", "collapsed", "severe bleeding", "unconscious", "unresponsive", 
    "poison", "poisoning", "toxic", "swallowed object", "bloated abdomen", 
    "pale gums", "extreme trauma", "paralysis"
]

URGENT_KEYWORDS = [
    "persistent vomiting", "vomiting blood", "blood in stool", "blood in urine",
    "severe pain", "high fever", "eye injury", "open wound", "deep cut",
    "straining to urinate", "dehydration", "lethargy", "refusing water"
]

def calculate_urgency(description: str, checklist: List[str], duration: str, severity: int) -> str:
    """
    Auto-calculates the urgency level for a pet's symptom intake.
    Returns: 'emergency', 'urgent', or 'routine'
    """
    text_corpus = (description + " " + " ".join(checklist)).lower()

    # Rule 1: Emergency criteria
    for keyword in EMERGENCY_KEYWORDS:
        if keyword in text_corpus:
            return "emergency"
    
    if severity >= 9:
        return "emergency"

    # Rule 2: Urgent criteria
    for keyword in URGENT_KEYWORDS:
        if keyword in text_corpus:
            return "urgent"

    # Severity >= 6 or prolonged duration (e.g. > 2 days)
    duration_lower = duration.lower()
    is_prolonged = any(k in duration_lower for k in ["3", "4", "5", "6", "7", "week", "weeks", "month", "> 2 days", "3-5 days", "1 week+"])
    
    if severity >= 6:
        return "urgent"
    
    if is_prolonged and severity >= 4:
        return "urgent"

    # Rule 3: Routine
    return "routine"
