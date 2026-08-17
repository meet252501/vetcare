import pytest
from backend.app.services.urgency import calculate_urgency

def test_emergency_keywords():
    assert calculate_urgency("My dog had a sudden seizure and collapsed", ["lethargy"], "1 hour", 8) == "emergency"
    assert calculate_urgency("Severe bleeding from paw", ["wound"], "30 mins", 7) == "emergency"
    assert calculate_urgency("Cat has difficulty breathing", [], "2 hours", 5) == "emergency"

def test_emergency_high_severity():
    assert calculate_urgency("Whining constantly and unable to move comfortably", ["pain"], "1 day", 9) == "emergency"
    assert calculate_urgency("Very weak", [], "1 day", 10) == "emergency"

def test_urgent_cases():
    assert calculate_urgency("Persistent vomiting since morning", ["vomiting"], "1 day", 5) == "urgent"
    assert calculate_urgency("Dog is limping badly", ["limping"], "1 day", 7) == "urgent"
    assert calculate_urgency("Mild cough that hasn't gone away", ["coughing"], "1 week", 4) == "urgent"

def test_routine_cases():
    assert calculate_urgency("Slight scratching on ear, normal energy and appetite", ["itching"], "1 day", 2) == "routine"
    assert calculate_urgency("Routine vaccination checkup and nail trim needed", [], "hours", 1) == "routine"
