-- Add Doctor record for the doctor user
-- Email: doctor@smartclinic.com

-- Get the UserId for the doctor
DECLARE @UserId INT;
SELECT @UserId = UserId FROM Users WHERE Email = 'doctor@smartclinic.com';

-- Check if Doctor record already exists
IF NOT EXISTS (SELECT 1 FROM Doctors WHERE UserId = @UserId)
BEGIN
    -- Create the Doctor record
    INSERT INTO Doctors (UserId, Specialization, Qualification, Experience, ConsultationFee, IsAvailable, CreatedAt)
    VALUES (@UserId, 'General Physician', 'MBBS, MD', 10, 500.00, 1, GETDATE());
    
    PRINT 'Doctor record created successfully';
END
ELSE
BEGIN
    PRINT 'Doctor record already exists';
END

-- Verify the creation
SELECT 
    u.UserId,
    u.FirstName,
    u.LastName,
    u.Email,
    u.Role,
    d.DoctorId,
    d.Specialization,
    d.Qualification,
    d.Experience,
    d.ConsultationFee
FROM Users u
LEFT JOIN Doctors d ON u.UserId = d.UserId
WHERE u.Email = 'doctor@smartclinic.com';
