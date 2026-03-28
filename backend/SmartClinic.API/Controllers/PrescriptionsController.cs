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
public class PrescriptionsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PrescriptionsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetPrescriptions([FromQuery] int? patientId)
    {
        var query = _context.Prescriptions
            .Include(p => p.Patient).ThenInclude(p => p.User)
            .Include(p => p.Doctor).ThenInclude(d => d.User)
            .AsQueryable();

        if (patientId.HasValue)
            query = query.Where(p => p.PatientId == patientId.Value);

        var prescriptions = await query
            .OrderByDescending(p => p.PrescribedDate)
            .Select(p => new PrescriptionDto
            {
                Id = p.Id,
                PatientId = p.PatientId,
                PatientName = $"{p.Patient.User.FirstName} {p.Patient.User.LastName}",
                DoctorId = p.DoctorId,
                DoctorName = $"{p.Doctor.User.FirstName} {p.Doctor.User.LastName}",
                Diagnosis = p.Diagnosis,
                Medications = p.Medications,
                Dosage = p.Dosage,
                Instructions = p.Instructions,
                PrescribedDate = p.PrescribedDate,
                Notes = p.Notes
            })
            .ToListAsync();

        return Ok(prescriptions);
    }

    [HttpPost]
    [Authorize(Roles = "Doctor,Admin")]
    public async Task<IActionResult> CreatePrescription([FromBody] CreatePrescriptionDto dto)
    {
        var prescription = new Prescription
        {
            PatientId = dto.PatientId,
            DoctorId = dto.DoctorId,
            AppointmentId = dto.AppointmentId,
            Diagnosis = dto.Diagnosis,
            Medications = dto.Medications,
            Dosage = dto.Dosage,
            Instructions = dto.Instructions,
            Notes = dto.Notes,
            PrescribedDate = DateTime.UtcNow
        };

        _context.Prescriptions.Add(prescription);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetPrescriptions), new { id = prescription.Id }, prescription);
    }
}
