export interface Patient {
  id: number;
  userId: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateOfBirth: Date;
  gender: string;
  address: string;
  bloodGroup: string;
  emergencyContact: string;
  medicalHistory: string;
}
