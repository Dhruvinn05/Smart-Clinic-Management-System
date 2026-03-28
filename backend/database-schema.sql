-- Smart Clinic Management System Database Schema
-- PostgreSQL Database

-- Users Table
CREATE TABLE "Users" (
    "Id" SERIAL PRIMARY KEY,
    "Email" VARCHAR(100) UNIQUE NOT NULL,
    "PasswordHash" TEXT NOT NULL,
    "FirstName" VARCHAR(50) NOT NULL,
    "LastName" VARCHAR(50) NOT NULL,
    "PhoneNumber" VARCHAR(20),
    "Role" VARCHAR(20) NOT NULL,
    "CreatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "IsActive" BOOLEAN DEFAULT TRUE
);

-- Departments Table
CREATE TABLE "Departments" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(100) NOT NULL,
    "Description" TEXT,
    "HeadOfDepartment" VARCHAR(100),
    "IsActive" BOOLEAN DEFAULT TRUE,
    "CreatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors Table
CREATE TABLE "Doctors" (
    "Id" SERIAL PRIMARY KEY,
    "UserId" INTEGER UNIQUE NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE,
    "Specialization" VARCHAR(100) NOT NULL,
    "LicenseNumber" VARCHAR(50) NOT NULL,
    "DepartmentId" INTEGER REFERENCES "Departments"("Id"),
    "Qualification" VARCHAR(200),
    "ExperienceYears" INTEGER,
    "ConsultationFee" VARCHAR(20),
    "AvailableHours" TEXT
);

-- Patients Table
CREATE TABLE "Patients" (
    "Id" SERIAL PRIMARY KEY,
    "UserId" INTEGER UNIQUE NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE,
    "DateOfBirth" DATE,
    "Gender" VARCHAR(10),
    "Address" TEXT,
    "BloodGroup" VARCHAR(5),
    "EmergencyContact" VARCHAR(20),
    "MedicalHistory" TEXT
);

-- Appointments Table
CREATE TABLE "Appointments" (
    "Id" SERIAL PRIMARY KEY,
    "PatientId" INTEGER NOT NULL REFERENCES "Patients"("Id") ON DELETE RESTRICT,
    "DoctorId" INTEGER NOT NULL REFERENCES "Doctors"("Id") ON DELETE RESTRICT,
    "AppointmentDate" TIMESTAMP NOT NULL,
    "TimeSlot" VARCHAR(20) NOT NULL,
    "Status" VARCHAR(20) DEFAULT 'Scheduled',
    "Reason" TEXT,
    "Notes" TEXT,
    "CreatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Prescriptions Table
CREATE TABLE "Prescriptions" (
    "Id" SERIAL PRIMARY KEY,
    "PatientId" INTEGER NOT NULL REFERENCES "Patients"("Id") ON DELETE RESTRICT,
    "DoctorId" INTEGER NOT NULL REFERENCES "Doctors"("Id") ON DELETE RESTRICT,
    "AppointmentId" INTEGER REFERENCES "Appointments"("Id"),
    "Diagnosis" TEXT NOT NULL,
    "Medications" TEXT NOT NULL,
    "Dosage" TEXT,
    "Instructions" TEXT,
    "PrescribedDate" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "Notes" TEXT
);

-- Indexes for better performance
CREATE INDEX idx_users_email ON "Users"("Email");
CREATE INDEX idx_appointments_patient ON "Appointments"("PatientId");
CREATE INDEX idx_appointments_doctor ON "Appointments"("DoctorId");
CREATE INDEX idx_appointments_date ON "Appointments"("AppointmentDate");
CREATE INDEX idx_prescriptions_patient ON "Prescriptions"("PatientId");
CREATE INDEX idx_prescriptions_doctor ON "Prescriptions"("DoctorId");

-- Sample Data
INSERT INTO "Users" ("Email", "PasswordHash", "FirstName", "LastName", "PhoneNumber", "Role") 
VALUES 
('admin@smartclinic.com', '$2a$11$hashedpassword', 'Admin', 'User', '+1234567890', 'Admin'),
('doctor@smartclinic.com', '$2a$11$hashedpassword', 'John', 'Smith', '+1234567891', 'Doctor'),
('patient@smartclinic.com', '$2a$11$hashedpassword', 'Jane', 'Doe', '+1234567892', 'Patient');

INSERT INTO "Departments" ("Name", "Description", "HeadOfDepartment") 
VALUES 
('Cardiology', 'Heart and cardiovascular system', 'Dr. John Smith'),
('Neurology', 'Brain and nervous system', 'Dr. Sarah Johnson'),
('Pediatrics', 'Child healthcare', 'Dr. Michael Brown'),
('Orthopedics', 'Bones and joints', 'Dr. Emily Davis');
