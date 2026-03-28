using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartClinic.Core.DTOs;
using SmartClinic.Infrastructure.Data;

namespace SmartClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class PatientsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PatientsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetPatients()
    {
        var patients = await _context.Patients
            .Include(p => p.User)
            .Select(p => new PatientDto
            {
                Id = p.Id,
                UserId = p.UserId,
                Email = p.User.Email,
                FirstName = p.User.FirstName,
                LastName = p.User.LastName,
                PhoneNumber = p.User.PhoneNumber,
                DateOfBirth = p.DateOfBirth,
                Gender = p.Gender,
                Address = p.Address,
                BloodGroup = p.BloodGroup,
                EmergencyContact = p.EmergencyContact,
                MedicalHistory = p.MedicalHistory
            })
            .ToListAsync();

        return Ok(patients);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetPatient(int id)
    {
        var patient = await _context.Patients
            .Include(p => p.User)
            .Where(p => p.Id == id)
            .Select(p => new PatientDto
            {
                Id = p.Id,
                UserId = p.UserId,
                Email = p.User.Email,
                FirstName = p.User.FirstName,
                LastName = p.User.LastName,
                PhoneNumber = p.User.PhoneNumber,
                DateOfBirth = p.DateOfBirth,
                Gender = p.Gender,
                Address = p.Address,
                BloodGroup = p.BloodGroup,
                EmergencyContact = p.EmergencyContact,
                MedicalHistory = p.MedicalHistory
            })
            .FirstOrDefaultAsync();

        if (patient == null)
            return NotFound();

        return Ok(patient);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePatient(int id, [FromBody] UpdatePatientDto dto)
    {
        var patient = await _context.Patients
            .Include(p => p.User)
            .FirstOrDefaultAsync(p => p.Id == id);
            
        if (patient == null)
            return NotFound();

        try
        {
            // Update User information
            patient.User.FirstName = dto.FirstName;
            patient.User.LastName = dto.LastName;
            patient.User.PhoneNumber = dto.PhoneNumber;

            // Update Patient information
            if (dto.DateOfBirth != default(DateTime))
            {
                patient.DateOfBirth = dto.DateOfBirth;
            }
            patient.Gender = dto.Gender ?? patient.Gender;
            patient.Address = dto.Address ?? patient.Address;
            patient.BloodGroup = dto.BloodGroup ?? patient.BloodGroup;
            patient.EmergencyContact = dto.EmergencyContact ?? patient.EmergencyContact;
            patient.MedicalHistory = dto.MedicalHistory ?? patient.MedicalHistory;

            _context.Entry(patient).State = EntityState.Modified;
            _context.Entry(patient.User).State = EntityState.Modified;
            
            await _context.SaveChangesAsync();

            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest(new { message = "Failed to update profile", error = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeletePatient(int id)
    {
        var patient = await _context.Patients.FindAsync(id);
        if (patient == null)
            return NotFound();

        _context.Patients.Remove(patient);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
