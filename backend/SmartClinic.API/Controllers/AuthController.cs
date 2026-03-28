using Microsoft.AspNetCore.Mvc;
using SmartClinic.Core.DTOs;
using SmartClinic.Core.Interfaces;
using SmartClinic.Infrastructure.Data;
using SmartClinic.Core.Entities;

namespace SmartClinic.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly ApplicationDbContext _context;

    public AuthController(IAuthService authService, ApplicationDbContext context)
    {
        _authService = authService;
        _context = context;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
    {
        try
        {
            var response = await _authService.LoginAsync(loginDto);
            return Ok(response);
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(new { message = ex.Message });
        }
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
    {
        try
        {
            var response = await _authService.RegisterAsync(registerDto);
            
            // If registering as patient, create patient profile
            if (registerDto.Role == "Patient")
            {
                var patient = new Patient
                {
                    UserId = response.UserId,
                    DateOfBirth = DateTime.UtcNow.AddYears(-25), // Default age
                    Gender = "Not Specified",
                    Address = "",
                    BloodGroup = "",
                    EmergencyContact = registerDto.PhoneNumber,
                    MedicalHistory = ""
                };
                
                _context.Patients.Add(patient);
                await _context.SaveChangesAsync();
                
                response.PatientId = patient.Id;
            }
            
            return Ok(response);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}
