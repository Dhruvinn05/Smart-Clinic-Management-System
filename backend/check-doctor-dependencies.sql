-- Check which doctors have appointments
SELECT 
    d.Id as DoctorId,
    CONCAT(u.FirstName, ' ', u.LastName) as DoctorName,
    COUNT(DISTINCT a.Id) as AppointmentCount,
    COUNT(DISTINCT p.Id) as PrescriptionCount
FROM Doctors d
INNER JOIN Users u ON d.UserId = u.Id
LEFT JOIN Appointments a ON d.Id = a.DoctorId
LEFT JOIN Prescriptions p ON d.Id = p.DoctorId
GROUP BY d.Id, u.FirstName, u.LastName
ORDER BY AppointmentCount DESC, PrescriptionCount DESC;

-- Show specific appointments for each doctor
SELECT 
    d.Id as DoctorId,
    CONCAT(u.FirstName, ' ', u.LastName) as DoctorName,
    a.Id as AppointmentId,
    a.AppointmentDate,
    a.Status
FROM Doctors d
INNER JOIN Users u ON d.UserId = u.Id
INNER JOIN Appointments a ON d.Id = a.DoctorId
ORDER BY d.Id, a.AppointmentDate;

-- Show specific prescriptions for each doctor
SELECT 
    d.Id as DoctorId,
    CONCAT(u.FirstName, ' ', u.LastName) as DoctorName,
    p.Id as PrescriptionId,
    p.PrescribedDate
FROM Doctors d
INNER JOIN Users u ON d.UserId = u.Id
INNER JOIN Prescriptions p ON d.Id = p.DoctorId
ORDER BY d.Id, p.PrescribedDate;
