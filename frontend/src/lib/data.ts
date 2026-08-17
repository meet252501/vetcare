export type PetStatus = "healthy" | "attention";

export type Pet = {
  id: string;
  name: string;
  species: "Dog" | "Cat";
  breed: string;
  age: string;
  ageYears: number;
  weight: string;
  sex: "Female" | "Male";
  photo: string;
  status: PetStatus;
  activeConsult: boolean;
  owner: string;
  microchip?: string;
};

export type Doctor = {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  focus: string[];
  species: string[];
  rating: number;
  reviews: number;
  photo: string;
  availableNow: boolean;
  fee: number;
  nextSlot: string;
  bio: string;
  years: number;
};

export type Visit = {
  id: string;
  petId: string;
  date: string;
  doctor: string;
  type: string;
  notes: string;
  outcome: string;
};

export type Vaccine = {
  id: string;
  petId: string;
  name: string;
  given: string;
  due: string;
  status: "current" | "due" | "overdue";
};

export type Rx = {
  id: string;
  petId: string;
  name: string;
  dose: string;
  remaining: string;
  prescriber: string;
  refillable: boolean;
};

export type Appointment = {
  id: string;
  date?: string;
  time: string;
  end: string;
  pet: string;
  species: string;
  owner: string;
  doctor: string;
  type: string;
  status: "upcoming" | "in-progress" | "complete";
  room: string;
  notes?: string;
  prescription?: string;
  outcome?: string;
};

export const ownerName = "Claire Brennan";

export const pets: Pet[] = [
  {
    id: "luna",
    name: "Luna",
    species: "Dog",
    breed: "Golden Retriever",
    age: "4 years",
    ageYears: 4,
    weight: "28.4 kg",
    sex: "Female",
    photo: "/images/pets/luna.jpg",
    status: "healthy",
    activeConsult: false,
    owner: ownerName,
    microchip: "981 020 012 445 821",
  },
  {
    id: "milo",
    name: "Milo",
    species: "Cat",
    breed: "Orange Tabby",
    age: "2 years",
    ageYears: 2,
    weight: "4.6 kg",
    sex: "Male",
    photo: "/images/pets/milo.jpg",
    status: "attention",
    activeConsult: true,
    owner: ownerName,
    microchip: "981 020 018 772 104",
  },
  {
    id: "scout",
    name: "Scout",
    species: "Dog",
    breed: "French Bulldog",
    age: "6 years",
    ageYears: 6,
    weight: "11.2 kg",
    sex: "Male",
    photo: "/images/pets/scout.jpg",
    status: "healthy",
    activeConsult: false,
    owner: ownerName,
    microchip: "981 020 009 331 670",
  },
  {
    id: "nori",
    name: "Nori",
    species: "Cat",
    breed: "Siamese mix",
    age: "1 year",
    ageYears: 1,
    weight: "3.8 kg",
    sex: "Female",
    photo: "/images/pets/nori.jpg",
    status: "healthy",
    activeConsult: true,
    owner: ownerName,
    microchip: "981 020 021 558 903",
  },
  {
    id: "bear",
    name: "Bear",
    species: "Dog",
    breed: "Border Collie",
    age: "8 years",
    ageYears: 8,
    weight: "20.1 kg",
    sex: "Male",
    photo: "/images/pets/bear.jpg",
    status: "attention",
    activeConsult: false,
    owner: ownerName,
    microchip: "981 020 004 119 266",
  },
];

export const doctors: Doctor[] = [
  {
    id: "amara",
    name: "Dr. Amara Singh",
    credentials: "DVM, DACVD",
    specialty: "Dermatology",
    focus: ["Dermatology", "Felines", "Allergy"],
    species: ["Cat", "Dog"],
    rating: 4.9,
    reviews: 312,
    photo: "/images/doctors/amara.jpg",
    availableNow: true,
    fee: 59,
    nextSlot: "Today, 2:15 PM",
    bio: "Board-certified dermatologist. Focused on chronic itch, otitis, and feline eosinophilic disease.",
    years: 11,
  },
  {
    id: "james",
    name: "Dr. James Okonkwo",
    credentials: "DVM, DACVS",
    specialty: "Orthopedics",
    focus: ["Orthopedics", "Canines", "Surgery"],
    species: ["Dog"],
    rating: 4.8,
    reviews: 248,
    photo: "/images/doctors/james.jpg",
    availableNow: false,
    fee: 79,
    nextSlot: "Tomorrow, 9:00 AM",
    bio: "Soft-tissue and orthopedic consults. Helps owners decide when imaging or referral is actually needed.",
    years: 14,
  },
  {
    id: "elena",
    name: "Dr. Elena Voss",
    credentials: "DVM, DABVP",
    specialty: "Internal medicine",
    focus: ["Internal medicine", "Exotics", "Felines"],
    species: ["Cat", "Bird", "Rabbit"],
    rating: 4.9,
    reviews: 190,
    photo: "/images/doctors/elena.jpg",
    availableNow: true,
    fee: 69,
    nextSlot: "Today, 3:40 PM",
    bio: "Internal medicine with a quiet, methodical intake. Especially strong on GI and endocrine cases.",
    years: 16,
  },
  {
    id: "mateo",
    name: "Dr. Mateo Alvarez",
    credentials: "DVM",
    specialty: "Urgent care",
    focus: ["Urgent care", "All species"],
    species: ["Dog", "Cat"],
    rating: 4.7,
    reviews: 421,
    photo: "/images/doctors/mateo.jpg",
    availableNow: true,
    fee: 49,
    nextSlot: "Today, 1:50 PM",
    bio: "Triage-first urgent care. Stabilizes what can wait at home and flags what cannot.",
    years: 8,
  },
  {
    id: "priya",
    name: "Dr. Priya Raman",
    credentials: "DVM, DACVN",
    specialty: "Nutrition",
    focus: ["Nutrition", "Felines", "Weight"],
    species: ["Cat", "Dog"],
    rating: 5.0,
    reviews: 164,
    photo: "/images/doctors/priya.jpg",
    availableNow: false,
    fee: 55,
    nextSlot: "Thu, 11:20 AM",
    bio: "Clinical nutritionist. Builds feeding plans that owners can actually keep.",
    years: 9,
  },
  {
    id: "helen",
    name: "Dr. Helen Cho",
    credentials: "DVM, DACVD",
    specialty: "Dermatology",
    focus: ["Dermatology", "All species"],
    species: ["Dog", "Cat"],
    rating: 4.8,
    reviews: 277,
    photo: "/images/doctors/helen.jpg",
    availableNow: true,
    fee: 59,
    nextSlot: "Today, 4:05 PM",
    bio: "Skin and ear disease across species. Known for clear home-care protocols after every visit.",
    years: 12,
  },
];

export const visits: Visit[] = [
  {
    id: "v1",
    petId: "milo",
    date: "Today",
    doctor: "Dr. Amara Singh",
    type: "Dermatology consult",
    notes: "Bilateral pinnal erythema, self-trauma at the neck. Cytology pending discussion.",
    outcome: "In progress",
  },
  {
    id: "v2",
    petId: "luna",
    date: "12 Mar 2026",
    doctor: "Dr. James Okonkwo",
    type: "Annual wellness",
    notes: "Heart and lungs clear. BCS 5/9. Discussed joint support given breed risk.",
    outcome: "Cleared",
  },
  {
    id: "v3",
    petId: "milo",
    date: "8 Jan 2026",
    doctor: "Dr. Elena Voss",
    type: "GI consult",
    notes: "Intermittent vomiting after meals. Trial of novel protein, 4 weeks.",
    outcome: "Dietary trial",
  },
  {
    id: "v4",
    petId: "scout",
    date: "2 Dec 2025",
    doctor: "Dr. Mateo Alvarez",
    type: "Respiratory check",
    notes: "Stertor at rest, no cyanosis. Weight down 0.4 kg. Cooling plan reviewed.",
    outcome: "Monitor",
  },
  {
    id: "v5",
    petId: "luna",
    date: "3 Nov 2025",
    doctor: "Dr. Helen Cho",
    type: "Dental assessment",
    notes: "Mild tartar 108/208. Home brushing started. Recheck in 6 months.",
    outcome: "Home care",
  },
  {
    id: "v6",
    petId: "bear",
    date: "19 Oct 2025",
    doctor: "Dr. James Okonkwo",
    type: "Lameness",
    notes: "Right hind intermittent skip. No cranial drawer on exam. Rest 10 days.",
    outcome: "Rest protocol",
  },
  {
    id: "v7",
    petId: "nori",
    date: "14 Sep 2025",
    doctor: "Dr. Priya Raman",
    type: "Kitten nutrition",
    notes: "Growth curve on track. Transitioned off kitten formula schedule.",
    outcome: "Plan set",
  },
  {
    id: "v8",
    petId: "bear",
    date: "22 Jun 2025",
    doctor: "Dr. Elena Voss",
    type: "Senior bloodwork",
    notes: "Mild SDMA elevation. Recheck chemistry in 3 months. Hydration emphasized.",
    outcome: "Watch kidneys",
  },
];

export const vaccines: Vaccine[] = [
  { id: "vx1", petId: "luna", name: "Rabies 3-year", given: "12 Mar 2026", due: "12 Mar 2029", status: "current" },
  { id: "vx2", petId: "luna", name: "DHPP", given: "12 Mar 2026", due: "12 Mar 2027", status: "current" },
  { id: "vx3", petId: "luna", name: "Leptospirosis", given: "12 Mar 2026", due: "12 Mar 2027", status: "current" },
  { id: "vx4", petId: "milo", name: "Rabies 1-year", given: "4 Apr 2025", due: "4 Apr 2026", status: "due" },
  { id: "vx5", petId: "milo", name: "FVRCP", given: "4 Apr 2025", due: "4 Apr 2026", status: "due" },
  { id: "vx6", petId: "scout", name: "Rabies 3-year", given: "18 Aug 2024", due: "18 Aug 2027", status: "current" },
  { id: "vx7", petId: "scout", name: "Bordetella", given: "2 Dec 2025", due: "2 Dec 2026", status: "current" },
  { id: "vx8", petId: "nori", name: "Rabies 1-year", given: "14 Sep 2025", due: "14 Sep 2026", status: "current" },
  { id: "vx9", petId: "nori", name: "FVRCP", given: "14 Sep 2025", due: "14 Sep 2026", status: "current" },
  { id: "vx10", petId: "bear", name: "Rabies 3-year", given: "9 Feb 2024", due: "9 Feb 2027", status: "current" },
  { id: "vx11", petId: "bear", name: "DHPP", given: "22 Jun 2025", due: "22 Jun 2026", status: "current" },
];

export const prescriptions: Rx[] = [
  {
    id: "rx1",
    petId: "milo",
    name: "Oclacitinib 5.4 mg",
    dose: "½ tab twice daily × 14 days",
    remaining: "9 days left",
    prescriber: "Dr. Amara Singh",
    refillable: true,
  },
  {
    id: "rx2",
    petId: "milo",
    name: "Miconazole / chlorhexidine wipe",
    dose: "Pinnae once daily",
    remaining: "Bottle 60%",
    prescriber: "Dr. Amara Singh",
    refillable: true,
  },
  {
    id: "rx3",
    petId: "bear",
    name: "Carprofen 75 mg",
    dose: "1 tab daily with food",
    remaining: "4 days left",
    prescriber: "Dr. James Okonkwo",
    refillable: true,
  },
  {
    id: "rx4",
    petId: "scout",
    name: "Ocular lubricant",
    dose: "OU twice daily",
    remaining: "As needed",
    prescriber: "Dr. Mateo Alvarez",
    refillable: false,
  },
  {
    id: "rx5",
    petId: "luna",
    name: "Joint chew (omega-3)",
    dose: "1 chew daily",
    remaining: "Open bottle",
    prescriber: "Dr. James Okonkwo",
    refillable: true,
  },
];

export const appointments: Appointment[] = [
  {
    id: "a1",
    time: "09:00",
    end: "09:20",
    pet: "Maple",
    species: "Cat",
    owner: "R. Patel",
    doctor: "Dr. Voss",
    type: "Recheck — GI",
    status: "complete",
    room: "V2",
    notes: "Patient is doing much better on the novel protein diet. Vomiting has resolved. Keep on current plan for 3 more months.",
    outcome: "Dietary trial successful",
    prescription: "Continue Novel Protein Diet",
  },
  {
    id: "a2",
    time: "09:30",
    end: "09:50",
    pet: "Milo",
    species: "Cat",
    owner: "C. Brennan",
    doctor: "Dr. Singh",
    type: "Dermatology",
    status: "in-progress",
    room: "V1",
  },
  {
    id: "a3",
    time: "10:00",
    end: "10:20",
    pet: "Nori",
    species: "Cat",
    owner: "C. Brennan",
    doctor: "Dr. Cho",
    type: "New consult",
    status: "in-progress",
    room: "V3",
  },
  {
    id: "a4",
    time: "10:30",
    end: "10:50",
    pet: "Hudson",
    species: "Dog",
    owner: "L. Chen",
    doctor: "Dr. Alvarez",
    type: "Urgent — limp",
    status: "upcoming",
    room: "V1",
  },
  {
    id: "a5",
    time: "11:00",
    end: "11:20",
    pet: "Luna",
    species: "Dog",
    owner: "C. Brennan",
    doctor: "Dr. Okonkwo",
    type: "Wellness follow-up",
    status: "upcoming",
    room: "V2",
  },
  {
    id: "a6",
    time: "11:30",
    end: "11:50",
    pet: "Pipp",
    species: "Rabbit",
    owner: "A. Brooks",
    doctor: "Dr. Voss",
    type: "Exotics",
    status: "upcoming",
    room: "V3",
  },
  {
    id: "a7",
    time: "13:00",
    end: "13:20",
    pet: "Bear",
    species: "Dog",
    owner: "C. Brennan",
    doctor: "Dr. Okonkwo",
    type: "Lameness review",
    status: "upcoming",
    room: "V2",
  },
  {
    id: "a8",
    time: "13:30",
    end: "13:50",
    pet: "Cleo",
    species: "Cat",
    owner: "M. Ibarra",
    doctor: "Dr. Raman",
    type: "Nutrition",
    status: "upcoming",
    room: "V1",
  },
  {
    id: "a9",
    time: "14:15",
    end: "14:35",
    pet: "Scout",
    species: "Dog",
    owner: "C. Brennan",
    doctor: "Dr. Alvarez",
    type: "Respiratory",
    status: "upcoming",
    room: "V3",
  },
  {
    id: "a10",
    time: "15:00",
    end: "15:20",
    pet: "Wren",
    species: "Dog",
    owner: "S. Ng",
    doctor: "Dr. Cho",
    type: "Skin cytology",
    status: "upcoming",
    room: "V1",
  },
];

export const symptoms = [
  "Vomiting",
  "Lethargy",
  "Itching / skin",
  "Limping",
  "No appetite",
  "Coughing",
] as const;

export const durations = ["Started today", "2–3 days", "About a week", "Longer than a month"];

export const severities = [
  { id: "mild", label: "Mild", hint: "Eating, drinking, themselves" },
  { id: "moderate", label: "Moderate", hint: "Off, but stable at home" },
  { id: "urgent", label: "Urgent", hint: "Pain, collapse, or not eating" },
];

export const plans = [
  {
    id: "essentials",
    name: "Essentials",
    price: 29,
    cadence: "per month",
    blurb: "One household, on-demand visits when something comes up.",
    features: [
      "Unlimited chat triage",
      "2 video consults / month",
      "Shared records for 2 pets",
      "Prescription refill requests",
      "48-hour written summary",
    ],
    cta: "Start Essentials",
    popular: false,
  },
  {
    id: "care",
    name: "Care+",
    price: 59,
    cadence: "per month",
    blurb: "The plan most multi-pet homes actually keep.",
    features: [
      "Unlimited chat triage",
      "Unlimited video consults",
      "Records for 5 pets",
      "Same-day dermatology slots",
      "Priority refill routing",
      "After-hours coverage",
    ],
    cta: "Choose Care+",
    popular: true,
  },
  {
    id: "clinic",
    name: "Practice",
    price: 149,
    cadence: "per clinician",
    blurb: "For clinics extending hours without adding rooms.",
    features: [
      "Shared schedule + rooms",
      "Medical notes in the consult",
      "Owner records sync",
      "Overnight on-call board",
      "Admin analytics",
      "SSO and role permissions",
    ],
    cta: "Talk to us",
    popular: false,
  },
];

export function getPet(id: string) {
  return pets.find((p) => p.id === id);
}

export function getDoctor(id: string) {
  return doctors.find((d) => d.id === id);
}

export const organicRadius = ["radius-tr", "radius-bl", "radius-tl", "radius-br"] as const;
