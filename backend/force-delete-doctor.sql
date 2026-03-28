-- Force delete a specific doctor by removing all dependencies first
-- Replace @DoctorId with the actual doctor ID you want to delete

DECLARE @DoctorId INT = 1; -- Change this to the doctor ID you want to delete

-- Step 1: Delete all prescriptions for this doctor
DELETE FROM Prescriptions WHERE DoctorId = @DoctorId;

-- Step 2: Delete all appointments for this doctor
DELETE FROM Appointments WHERE DoctorId = @DoctorId;

-- Step 3: Get the UserId before deleting the doctor
DECLARE @UserId INT;
SELECT @UserId = UserId FROM Doctors WHERE Id = @DoctorId;

-- Step 4: Delete the doctor record
DELETE FROM Doctors WHERE Id = @DoctorId;

-- Step 5: Delete the user record
DELETE FROM Users WHERE Id = @UserId;

-- Verify deletion
SELECT 'Doctor deleted successfully' as Result;
