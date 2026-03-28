-- Create Doctor User
-- Password: Doctor@123

-- First, create the user
INSERT INTO Users (FirstName, LastName, Email, PhoneNumber, PasswordHash, Role, CreatedAt)
VALUES ('Dr. Sarah', 'Patel', 'doctor@smartclinic.com', '+91 98765 11111', 
        '$2a$11$8vJ5YqJ5YqJ5YqJ5YqJ5YeK5YqJ5YqJ5YqJ5YqJ5YqJ5YqJ5YqJ5Y', 
        'Doctor', GETDATE());

-- Get the UserId we just created
DECLARE @UserId INT = SCOPE_IDENTITY();

-- Create the Doctor record
INSERT INTO Doctors (UserId, Specialization, Qualification, Experience, ConsultationFee, IsAvailable, CreatedAt)
VALUES (@UserId, 'General Physician', 'MBBS, MD', 10, 500.00, 1, GETDATE());

-- Verify the creation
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
WHERE u.Email = 'doctor@smartclinic.com';
