from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from backend.app.db.session import engine, Base, SessionLocal
from backend.app.models.models import (
    User, DoctorProfile, Pet, SymptomReport, Appointment, MedicalNote, Prescription, Review, Inventory, Notification
)
from backend.app.core.security import hash_password

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(User).first():
            print("Database already contains data, skipping seed.")
            return

        print("Seeding database with sample demo data...")

        # 1. Admin
        admin = User(
            id="admin-user-001",
            name="Platform Admin",
            email="admin@vetcare.com",
            password_hash=hash_password("admin123"),
            role="admin",
            is_active=True
        )
        db.add(admin)

        # 2. Doctors
        doc1_user = User(
            id="doc-user-001",
            name="Dr. Maya Patel, DVM",
            email="maya@vetcare.com",
            password_hash=hash_password("doctor123"),
            role="doctor",
            is_active=True
        )
        doc1_profile = DoctorProfile(
            user_id=doc1_user.id,
            specialty="Emergency & Critical Care",
            bio="Board-certified emergency veterinary specialist with 12+ years triaging acute canine & feline cases.",
            license_number="VET-CA-89241",
            approved=True,
            rating_avg=4.9
        )
        doc1_user.doctor_profile = doc1_profile
        db.add(doc1_user)

        doc2_user = User(
            id="doc-user-002",
            name="Dr. Liam Vance, BVSc",
            email="liam@vetcare.com",
            password_hash=hash_password("doctor123"),
            role="doctor",
            is_active=True
        )
        doc2_profile = DoctorProfile(
            user_id=doc2_user.id,
            specialty="Orthopedics & Sports Medicine",
            bio="Specialist in canine mobility, joint rehabilitation, and post-surgical recovery telemedicine.",
            license_number="VET-NY-51102",
            approved=True,
            rating_avg=4.8
        )
        doc2_user.doctor_profile = doc2_profile
        db.add(doc2_user)

        doc3_user = User(
            id="doc-user-003",
            name="Dr. Elena Rostova, PhD, DVM",
            email="elena@vetcare.com",
            password_hash=hash_password("doctor123"),
            role="doctor",
            is_active=False
        )
        doc3_profile = DoctorProfile(
            user_id=doc3_user.id,
            specialty="Dermatology & Feline Internal Medicine",
            bio="Passionate about allergy management, skin disease diagnosis, and low-stress cat examinations.",
            license_number="VET-TX-33890",
            approved=True,
            rating_avg=5.0
        )
        doc3_user.doctor_profile = doc3_profile
        db.add(doc3_user)

        # 3. Pet Owners
        owner1 = User(
            id="owner-user-001",
            name="Sarah Jenkins",
            email="sarah@vetcare.com",
            password_hash=hash_password("user123"),
            role="user",
            is_active=True
        )
        db.add(owner1)

        owner2 = User(
            id="owner-user-002",
            name="David Kim",
            email="david@vetcare.com",
            password_hash=hash_password("user123"),
            role="user",
            is_active=True
        )
        db.add(owner2)

        # 4. Pets
        pet1 = Pet(
            id="pet-001",
            owner_id=owner1.id,
            name="Luna",
            species="Dog",
            breed="Golden Retriever",
            age=3,
            weight=28.5,
            allergies="Seasonal grass pollen",
            photo_url="https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&auto=format&fit=crop&q=60"
        )
        pet2 = Pet(
            id="pet-002",
            owner_id=owner1.id,
            name="Milo",
            species="Cat",
            breed="British Shorthair",
            age=2,
            weight=4.8,
            allergies="None",
            photo_url="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=60"
        )
        pet3 = Pet(
            id="pet-003",
            owner_id=owner2.id,
            name="Rocky",
            species="Dog",
            breed="French Bulldog",
            age=4,
            weight=12.2,
            allergies="Chicken protein",
            photo_url="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&auto=format&fit=crop&q=60"
        )
        db.add_all([pet1, pet2, pet3])

        # 5. Symptom Reports & Appointments
        rep1 = SymptomReport(
            id="report-001",
            pet_id=pet1.id,
            description="Limping on the front right leg after playing in the park. Whines when pressure is applied to the paw.",
            symptoms_checklist=["Limping / Mobility", "Pain on touch"],
            duration="1 day",
            severity=6,
            urgency="urgent",
            status="accepted"
        )
        db.add(rep1)

        appt1 = Appointment(
            id="appt-001",
            symptom_report_id=rep1.id,
            user_id=owner1.id,
            doctor_id=doc2_user.id,
            scheduled_at=datetime.utcnow() - timedelta(hours=2),
            status="completed"
        )
        db.add(appt1)

        note1 = MedicalNote(
            id="note-001",
            appointment_id=appt1.id,
            doctor_id=doc2_user.id,
            private_note="Patient showed mild localized tenderness around digit 3. No crepitus or joint instability detected. Suspect minor soft tissue sprain.",
            public_remark="Luna has a mild paw strain. Restrict strenuous running for 5 days. Apply cold compress 10 mins twice daily."
        )
        presc1 = Prescription(
            id="presc-001",
            appointment_id=appt1.id,
            medicine_name="Meloxicam Oral Suspension (1.5 mg/mL)",
            dosage="0.1 mg/kg once daily with food",
            duration="5 days",
            instructions="Give with morning meal. Discontinue if any stomach upset occurs."
        )
        rev1 = Review(
            id="rev-001",
            appointment_id=appt1.id,
            rating=5,
            comment="Dr. Liam was amazing and calm. Luna was able to rest comfortably within hours!"
        )
        db.add_all([note1, presc1, rev1])

        # Active pending queue case
        rep2 = SymptomReport(
            id="report-002",
            pet_id=pet3.id,
            description="Rocky is coughing persistently with slight respiratory wheezing after morning walk.",
            symptoms_checklist=["Coughing / Wheezing", "Lethargy"],
            duration="2 days",
            severity=7,
            urgency="urgent",
            status="pending"
        )
        db.add(rep2)

        appt2 = Appointment(
            id="appt-002",
            symptom_report_id=rep2.id,
            user_id=owner2.id,
            doctor_id=None,
            status="scheduled"
        )
        db.add(appt2)

        # 6. Inventory
        inv_items = [
            Inventory(item_name="Meloxicam 1.5mg/ml (100ml)", quantity=45, unit="bottles", reorder_threshold=15),
            Inventory(item_name="Amoxicillin-Clavulanate 250mg", quantity=120, unit="tablets", reorder_threshold=30),
            Inventory(item_name="Gabapentin 100mg Capsules", quantity=80, unit="capsules", reorder_threshold=25),
            Inventory(item_name="Otic Flush Ear Cleanser", quantity=22, unit="bottles", reorder_threshold=10),
            Inventory(item_name="Microchip Transponders ISO", quantity=60, unit="units", reorder_threshold=20),
            Inventory(item_name="Surgical Suture 3-0 Monocryl", quantity=8, unit="boxes", reorder_threshold=12)
        ]
        db.add_all(inv_items)

        # 7. Notifications
        notif1 = Notification(
            user_id=owner1.id,
            type="prescription_ready",
            message="Digital prescription for Meloxicam is ready in Luna's pet profile.",
            read=True
        )
        notif2 = Notification(
            user_id=owner1.id,
            type="vaccine_reminder",
            message="Reminder: Milo's annual FVRCP booster vaccination is due in 2 weeks.",
            read=False
        )
        db.add_all([notif1, notif2])

        db.commit()
        print("Seed data successfully committed!")

    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
