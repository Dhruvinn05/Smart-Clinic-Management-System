-- Smart Clinic Sample Data
-- તમારા database માં sample data add કરવા માટે

-- 1. Add Departments (વિભાગો)
INSERT INTO "Departments" ("Name", "Description", "HeadOfDepartment", "IsActive", "CreatedAt") 
VALUES 
('Cardiology', 'Heart and cardiovascular system care', 'Dr. Rajesh Patel', true, NOW()),
('Neurology', 'Brain and nervous system treatment', 'Dr. Priya Shah', true, NOW()),
('Pediatrics', 'Child healthcare and treatment', 'Dr. Amit Desai', true, NOW()),
('Orthopedics', 'Bone and joint treatment', 'Dr. Neha Mehta', true, NOW()),
('General Medicine', 'General health checkup and treatment', 'Dr. Kiran Kumar', true, NOW());

-- 2. Add Admin User
INSERT INTO "Users" ("Email", "PasswordHash", "FirstName", "LastName", "PhoneNumber", "Role", "CreatedAt", "IsActive")
VALUES 
('admin@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Admin', 'User', '+919876543210', 'Admin', NOW(), true);

-- 3. Add Doctor Users
INSERT INTO "Users" ("Email", "PasswordHash", "FirstName", "LastName", "PhoneNumber", "Role", "CreatedAt", "IsActive")
VALUES 
('dr.patel@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Rajesh', 'Patel', '+919876543211', 'Doctor', NOW(), true),
('dr.shah@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Priya', 'Shah', '+919876543212', 'Doctor', NOW(), true),
('dr.desai@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Amit', 'Desai', '+919876543213', 'Doctor', NOW(), true),
('dr.mehta@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Neha', 'Mehta', '+919876543214', 'Doctor', NOW(), true);

-- 4. Add Doctors (Doctor profiles)
INSERT INTO "Doctors" ("UserId", "Specialization", "LicenseNumber", "DepartmentId", "Qualification", "ExperienceYears", "ConsultationFee", "AvailableHours")
VALUES 
(2, 'Cardiology', 'MED-CARD-001', 1, 'MD, DM (Cardiology)', 15, '₹1000', 'Mon-Fri: 9AM-5PM'),
(3, 'Neurology', 'MED-NEURO-002', 2, 'MD, DM (Neurology)', 12, '₹1200', 'Mon-Sat: 10AM-6PM'),
(4, 'Pediatrics', 'MED-PED-003', 3, 'MD (Pediatrics)', 10, '₹800', 'Mon-Fri: 8AM-4PM'),
(5, 'Orthopedics', 'MED-ORTHO-004', 4, 'MS (Orthopedics)', 8, '₹900', 'Mon-Sat: 9AM-5PM');

-- 5. Add Sample Patient User
INSERT INTO "Users" ("Email", "PasswordHash", "FirstName", "LastName", "PhoneNumber", "Role", "CreatedAt", "IsActive")
VALUES 
('patient@test.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Dhruvin', 'Bhimani', '+919876543220', 'Patient', NOW(), true);

-- 6. Add Patient Profile
INSERT INTO "Patients" ("UserId", "DateOfBirth", "Gender", "Address", "BloodGroup", "EmergencyContact", "MedicalHistory")
VALUES 
(6, '1995-01-15', 'Male', 'Ahmedabad, Gujarat', 'O+', '+919876543221', 'No known allergies');

-- Display counts
SELECT 'Data Added Successfully!' as message;
SELECT COUNT(*) as total_departments FROM "Departments";
SELECT COUNT(*) as total_users FROM "Users";
SELECT COUNT(*) as total_doctors FROM "Doctors";
SELECT COUNT(*) as total_patients FROM "Patients";
