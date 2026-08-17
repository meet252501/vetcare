export type StatusTone = 'live' | 'urgent' | 'completed' | 'scheduled' | 'cancelled' | 'neutral';

export type Cue = 'perk-up' | 'paw-dot' | 'heartbeat' | 'paw-stamp' | 'trail';

export type ToastKind = 'success' | 'warning' | 'error';

export interface ToastItem {
  id: string;
  kind: ToastKind;
  title: string;
  body: string;
  duration: number;
}

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  weight: string;
  photo: string;
  guardian: string;
  nextVisit: string;
  status: StatusTone;
  story: string;
  notes: string[];
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  focus: string;
  years: string;
  photo: string;
  live: boolean;
  nextOpen: string;
  caseload: number;
}

export interface Appointment {
  id: string;
  petId: string;
  petName: string;
  species: string;
  photo: string;
  reason: string;
  doctor: string;
  time: string;
  room: string;
  status: 'completed' | 'in-progress' | 'scheduled' | 'cancelled';
  activeNow?: boolean;
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  hint: string;
  cue?: 'live' | 'urgent' | 'none';
}
