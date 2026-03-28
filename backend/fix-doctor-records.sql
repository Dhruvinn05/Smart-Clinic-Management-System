-- Fix Doctor Records for Existing Doctor Users
-- This script adds Doctor records for users with role 'Doctor' who don't have a Doctor profile

-- First, check which doctor users don't have Doctor records
SELECT 
    u.UserId,
    u.FirstName,
    u.LastName,
    u.Email,
    u.Role,
    d.DoctorId
FROM Users u
LEFT JOIN Doctors d ON u.UserId = d.UserId
WHERE u.Role = 'Doctor' AND d.DoctorId IS NULL;

-- Create a default department if it doesn't exist
IF NOT EXISTS (SELECT 1 FROM Departments WHERE DepartmentId = 1)
BEGIN
    SET IDENTITY_INSERT Departments ON;
    INSERT INTO Departments (DepartmentId, Name, Description, HeadOfDepartment, IsActive, CreatedAt)
    VALUES (1, 'General Medicine', 'General medical services', 'Dr. Admin', 1, GETDATE());
    SET IDENTITY_INSERT Departments OFF;
END

-- Add Doctor records for users who don't have them
INSERT INTO Doctors (UserId, Specialization, LicenseNumber, DepartmentId, Qualification, ExperienceYears, ConsultationFee, AvailableHours)
SELECT 
    u.UserId,
    'General Physician' as Specialization,
    'MED-' + CAST(u.UserId AS VARCHAR(10)) as LicenseNumber,
    1 as DepartmentId,
    'MBBS' as Qualification,
    5 as ExperienceYears,
    '500' as ConsultationFee,
    '9:00 AM - 5:00 PM' as AvailableHours
FROM Users u
LEFT JOIN Doctors d ON u.UserId = d.UserId
WHERE u.Role = 'Doctor' AND d.DoctorId IS NULL;

-- Verify the fix
SELECT 
    u.UserId,
    u.FirstName,
    u.LastName,
    u.Email,
    u.Role,
    d.DoctorId,
    d.Specialization,
    d.Qualification
FROM Users u
LEFT JOIN Doctors d ON u.UserId = d.UserId
WHERE u.Role = 'Doctor';

PRINT 'Doctor records have been created successfully!';
