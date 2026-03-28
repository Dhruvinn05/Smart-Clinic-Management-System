export interface Doctor {
  id: number;
  userId: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  specialization: string;
  licenseNumber: string;
  departmentId: number;
  departmentName: string;
  qualification: string;
  experienceYears: number;
  consultationFee: string;
  availableHours: string;
}
