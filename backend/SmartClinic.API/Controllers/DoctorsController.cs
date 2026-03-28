using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartClinic.Core.DTOs;
using SmartClinic.Core.Entities;
using SmartClinic.Infrastructure.Data;

namespace SmartClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DoctorsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DoctorsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetDoctors()
    {
        var doctors = await _context.Doctors
            .Include(d => d.User)
            .Include(d => d.Department)
            .Select(d => new DoctorDto
            {
                Id = d.Id,
                UserId = d.UserId,
                Email = d.User.Email,
                FirstName = d.User.FirstName,
                LastName = d.User.LastName,
                PhoneNumber = d.User.PhoneNumber,
                Specialization = d.Specialization,
                LicenseNumber = d.LicenseNumber,
                DepartmentId = d.DepartmentId,
                DepartmentName = d.Department.Name,
                Qualification = d.Qualification,
                ExperienceYears = d.ExperienceYears,
                ConsultationFee = d.ConsultationFee,
                AvailableHours = d.AvailableHours
            })
            .ToListAsync();

        return Ok(doctors);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetDoctor(int id)
    {
        var doctor = await _context.Doctors
            .Include(d => d.User)
            .Include(d => d.Department)
            .Where(d => d.Id == id)
            .Select(d => new DoctorDto
            {
                Id = d.Id,
                UserId = d.UserId,
                Email = d.User.Email,
                FirstName = d.User.FirstName,
                LastName = d.User.LastName,
                PhoneNumber = d.User.PhoneNumber,
                Specialization = d.Specialization,
                LicenseNumber = d.LicenseNumber,
                DepartmentId = d.DepartmentId,
                DepartmentName = d.Department.Name,
                Qualification = d.Qualification,
                ExperienceYears = d.ExperienceYears,
                ConsultationFee = d.ConsultationFee,
                AvailableHours = d.AvailableHours
            })
            .FirstOrDefaultAsync();

        if (doctor == null)
            return NotFound();

        return Ok(doctor);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> CreateDoctor([FromBody] CreateDoctorDto dto)
    {
        try
        {
            // Check if email already exists
            var existingUser = await _context.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already exists" });
            }

            // Check if department exists
            var department = await _context.Departments.FindAsync(dto.DepartmentId);
            if (department == null)
            {
                return BadRequest(new { message = "Department not found" });
            }

            var user = new User
            {
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                PhoneNumber = dto.PhoneNumber,
                Role = "Doctor",
                CreatedAt = DateTime.UtcNow,
                IsActive = true
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            var doctor = new Doctor
            {
                UserId = user.Id,
                Specialization = dto.Specialization,
                LicenseNumber = dto.LicenseNumber,
                DepartmentId = dto.DepartmentId,
                Qualification = dto.Qualification,
                ExperienceYears = dto.ExperienceYears,
                ConsultationFee = dto.ConsultationFee,
                AvailableHours = dto.AvailableHours
            };

            _context.Doctors.Add(doctor);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Doctor created successfully", doctorId = doctor.Id });
        }
        catch (DbUpdateException dbEx)
        {
            return StatusCode(500, new { message = $"Database error: {dbEx.InnerException?.Message ?? dbEx.Message}" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = $"Error creating doctor: {ex.Message}" });
        }
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteDoctor(int id)
    {
        try
        {
            // Check if doctor exists
            var doctor = await _context.Doctors
                .Include(d => d.User)
                .FirstOrDefaultAsync(d => d.Id == id);
                
            if (doctor == null)
                return NotFound(new { message = "Doctor not found" });

            // Check for related records
            var appointmentCount = await _context.Appointments.CountAsync(a => a.DoctorId == id);
            var prescriptionCount = await _context.Prescriptions.CountAsync(p => p.DoctorId == id);

            // If doctor has appointments or prescriptions, CASCADE DELETE them
            if (appointmentCount > 0 || prescriptionCount > 0)
            {
                // Delete all appointments for this doctor
                var appointments = await _context.Appointments.Where(a => a.DoctorId == id).ToListAsync();
                _context.Appointments.RemoveRange(appointments);

                // Delete all prescriptions for this doctor
                var prescriptions = await _context.Prescriptions.Where(p => p.DoctorId == id).ToListAsync();
                _context.Prescriptions.RemoveRange(prescriptions);

                await _context.SaveChangesAsync();
            }

            var userId = doctor.UserId;

            // Delete the doctor
            _context.Doctors.Remove(doctor);
            await _context.SaveChangesAsync();

            // Delete the associated user
            var user = await _context.Users.FindAsync(userId);
            if (user != null)
            {
                _context.Users.Remove(user);
                await _context.SaveChangesAsync();
            }

            return Ok(new { message = "Doctor deleted successfully" });
        }
        catch (DbUpdateException dbEx)
        {
            return StatusCode(500, new { message = $"Database error: {dbEx.InnerException?.Message ?? dbEx.Message}" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = $"Error: {ex.Message}" });
        }
    }
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateDoctor(int id, [FromBody] UpdateDoctorDto dto)
    {
        var doctor = await _context.Doctors.FindAsync(id);
        if (doctor == null)
            return NotFound();

        // Update only the fields that are provided
        if (!string.IsNullOrEmpty(dto.Specialization))
            doctor.Specialization = dto.Specialization;
        
        if (!string.IsNullOrEmpty(dto.LicenseNumber))
            doctor.LicenseNumber = dto.LicenseNumber;
        
        if (dto.DepartmentId.HasValue && dto.DepartmentId.Value > 0)
            doctor.DepartmentId = dto.DepartmentId.Value;
        
        if (!string.IsNullOrEmpty(dto.Qualification))
            doctor.Qualification = dto.Qualification;
        
        if (dto.ExperienceYears >= 0)
            doctor.ExperienceYears = dto.ExperienceYears;
        
        if (!string.IsNullOrEmpty(dto.ConsultationFee))
            doctor.ConsultationFee = dto.ConsultationFee;
        
        if (!string.IsNullOrEmpty(dto.AvailableHours))
            doctor.AvailableHours = dto.AvailableHours;

        await _context.SaveChangesAsync();

        return Ok(new { message = "Doctor updated successfully" });
    }

}
