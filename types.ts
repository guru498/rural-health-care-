
export enum UserRole {
  PATIENT = 'Patient',
  DOCTOR = 'Doctor',
}

export interface User {
  id: string;
  name: string;
  email: string,
  username: string;
  password: string,
  role: UserRole;
  avatar: string;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  TELECONSULTATION = 'TELECONSULTATION',
  RECORDS = 'RECORDS',
  AWARENESS = 'AWARENESS',
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  availability: string[];
  avatar: string;
}

export interface HealthRecord {
  id: string;
  name: string;
  type: 'pdf' | 'jpg' | 'png';
  date: string;
  url: string;
}

export interface Appointment {
  id: string;
  doctor: Doctor;
  appointmentTime: string;
  status: string;
}
