using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartClinic.Infrastructure.Data;

namespace SmartClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TestController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("database-status")]
    public async Task<IActionResult> GetDatabaseStatus()
    {
        var status = new
        {
            message = "Database Connection Successful!",
            tables = new
            {
                users = await _context.Users.CountAsync(),
                departments = await _context.Departments.CountAsync(),
                doctors = await _context.Doctors.CountAsync(),
                patients = await _context.Patients.CountAsync(),
                appointments = await _context.Appointments.CountAsync(),
                prescriptions = await _context.Prescriptions.CountAsync()
            },
            timestamp = DateTime.UtcNow
        };

        return Ok(status);
    }

    [HttpGet("all-data")]
    public async Task<IActionResult> GetAllData()
    {
        var data = new
        {
            users = await _context.Users
                .Select(u => new { u.Id, u.Email, u.FirstName, u.LastName, u.Role })
                .ToListAsync(),
            
            departments = await _context.Departments
                .Select(d => new { d.Id, d.Name, d.Description, d.HeadOfDepartment })
                .ToListAsync(),
            
            doctors = await _context.Doctors
                .Include(d => d.User)
                .Include(d => d.Department)
                .Select(d => new 
                { 
                    d.Id, 
                    Name = d.User.FirstName + " " + d.User.LastName,
                    d.Specialization,
                    Department = d.Department.Name,
                    d.ConsultationFee
                })
                .ToListAsync(),
            
            patients = await _context.Patients
                .Include(p => p.User)
                .Select(p => new 
                { 
                    p.Id, 
                    Name = p.User.FirstName + " " + p.User.LastName,
                    p.User.Email,
                    p.BloodGroup
                })
                .ToListAsync(),
            
            appointments = await _context.Appointments
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .Select(a => new 
                { 
                    a.Id,
                    Patient = a.Patient.User.FirstName + " " + a.Patient.User.LastName,
                    Doctor = a.Doctor.User.FirstName + " " + a.Doctor.User.LastName,
                    a.AppointmentDate,
                    a.Status
                })
                .ToListAsync()
        };

        return Ok(data);
    }

    [HttpPost("seed-sample-data")]
    public async Task<IActionResult> SeedSampleData()
    {
        try
        {
            // Check if data already exists
            if (await _context.Departments.AnyAsync())
            {
                return Ok(new { message = "Sample data already exists!" });
            }

            // Add Departments
            var departments = new[]
            {
                new SmartClinic.Core.Entities.Department { Name = "Cardiology", Description = "Heart care", HeadOfDepartment = "Dr. Rajesh Patel", IsActive = true, CreatedAt = DateTime.UtcNow },
                new SmartClinic.Core.Entities.Department { Name = "Neurology", Description = "Brain care", HeadOfDepartment = "Dr. Priya Shah", IsActive = true, CreatedAt = DateTime.UtcNow },
                new SmartClinic.Core.Entities.Department { Name = "Pediatrics", Description = "Child care", HeadOfDepartment = "Dr. Amit Desai", IsActive = true, CreatedAt = DateTime.UtcNow },
                new SmartClinic.Core.Entities.Department { Name = "Orthopedics", Description = "Bone care", HeadOfDepartment = "Dr. Neha Mehta", IsActive = true, CreatedAt = DateTime.UtcNow }
            };
            _context.Departments.AddRange(departments);
            await _context.SaveChangesAsync();

            // Add Doctor Users
            var doctorUsers = new[]
            {
                new SmartClinic.Core.Entities.User { Email = "dr.patel@clinic.com", PasswordHash = BCrypt.Net.BCrypt.HashPassword("Doctor123!"), FirstName = "Rajesh", LastName = "Patel", PhoneNumber = "+919876543211", Role = "Doctor", CreatedAt = DateTime.UtcNow, IsActive = true },
                new SmartClinic.Core.Entities.User { Email = "dr.shah@clinic.com", PasswordHash = BCrypt.Net.BCrypt.HashPassword("Doctor123!"), FirstName = "Priya", LastName = "Shah", PhoneNumber = "+919876543212", Role = "Doctor", CreatedAt = DateTime.UtcNow, IsActive = true },
                new SmartClinic.Core.Entities.User { Email = "dr.desai@clinic.com", PasswordHash = BCrypt.Net.BCrypt.HashPassword("Doctor123!"), FirstName = "Amit", LastName = "Desai", PhoneNumber = "+919876543213", Role = "Doctor", CreatedAt = DateTime.UtcNow, IsActive = true },
                new SmartClinic.Core.Entities.User { Email = "dr.mehta@clinic.com", PasswordHash = BCrypt.Net.BCrypt.HashPassword("Doctor123!"), FirstName = "Neha", LastName = "Mehta", PhoneNumber = "+919876543214", Role = "Doctor", CreatedAt = DateTime.UtcNow, IsActive = true }
            };
            _context.Users.AddRange(doctorUsers);
            await _context.SaveChangesAsync();

            // Add Doctors
            var doctors = new[]
            {
                new SmartClinic.Core.Entities.Doctor { UserId = doctorUsers[0].Id, Specialization = "Cardiology", LicenseNumber = "MED-001", DepartmentId = departments[0].Id, Qualification = "MD, DM", ExperienceYears = 15, ConsultationFee = "₹1000", AvailableHours = "Mon-Fri: 9AM-5PM" },
                new SmartClinic.Core.Entities.Doctor { UserId = doctorUsers[1].Id, Specialization = "Neurology", LicenseNumber = "MED-002", DepartmentId = departments[1].Id, Qualification = "MD, DM", ExperienceYears = 12, ConsultationFee = "₹1200", AvailableHours = "Mon-Sat: 10AM-6PM" },
                new SmartClinic.Core.Entities.Doctor { UserId = doctorUsers[2].Id, Specialization = "Pediatrics", LicenseNumber = "MED-003", DepartmentId = departments[2].Id, Qualification = "MD", ExperienceYears = 10, ConsultationFee = "₹800", AvailableHours = "Mon-Fri: 8AM-4PM" },
                new SmartClinic.Core.Entities.Doctor { UserId = doctorUsers[3].Id, Specialization = "Orthopedics", LicenseNumber = "MED-004", DepartmentId = departments[3].Id, Qualification = "MS", ExperienceYears = 8, ConsultationFee = "₹900", AvailableHours = "Mon-Sat: 9AM-5PM" }
            };
            _context.Doctors.AddRange(doctors);
            await _context.SaveChangesAsync();

            return Ok(new 
            { 
                message = "Sample data added successfully!",
                departments = departments.Length,
                doctors = doctors.Length
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPost("create-admin")]
    public async Task<IActionResult> CreateAdmin()
    {
        try
        {
            // Check if admin already exists
            var existingAdmin = await _context.Users.FirstOrDefaultAsync(u => u.Email == "admin@smartclinic.com");
            if (existingAdmin != null)
            {
                return Ok(new { message = "Admin user already exists!", email = "admin@smartclinic.com", password = "Admin@123" });
            }

            // Create admin user
            var adminUser = new SmartClinic.Core.Entities.User
            {
                Email = "admin@smartclinic.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                FirstName = "Admin",
                LastName = "User",
                PhoneNumber = "+919876543210",
                Role = "Admin",
                CreatedAt = DateTime.UtcNow,
                IsActive = true
            };

            _context.Users.Add(adminUser);
            await _context.SaveChangesAsync();

            return Ok(new 
            { 
                message = "Admin user created successfully!",
                email = "admin@smartclinic.com",
                password = "Admin@123",
                note = "You can now login with these credentials"
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}
