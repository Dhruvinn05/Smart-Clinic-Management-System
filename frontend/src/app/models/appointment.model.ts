export interface Appointment {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  specialization: string;
  appointmentDate: Date;
  timeSlot: string;
  status: string;
  reason: string;
  notes: string;
}

export interface CreateAppointment {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
  timeSlot: string;
  reason: string;
}
