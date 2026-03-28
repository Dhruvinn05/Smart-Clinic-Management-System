using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using SmartClinic.Core.DTOs;
using SmartClinic.Core.Entities;
using SmartClinic.Core.Interfaces;
using SmartClinic.Infrastructure.Data;

namespace SmartClinic.Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly IRepository<User> _userRepository;
    private readonly IConfiguration _configuration;
    private readonly ApplicationDbContext _context;

    public AuthService(IRepository<User> userRepository, IConfiguration configuration, ApplicationDbContext context)
    {
        _userRepository = userRepository;
        _configuration = configuration;
        _context = context;
    }

    public async Task<LoginResponseDto> LoginAsync(LoginDto loginDto)
    {
        var users = await _userRepository.FindAsync(u => u.Email == loginDto.Email);
        var user = users.FirstOrDefault();

        if (user == null || !BCrypt.Net.BCrypt.Verify(loginDto.Password, user.PasswordHash))
        {
            throw new UnauthorizedAccessException("Invalid credentials");
        }

        var token = GenerateJwtToken(user.Id, user.Email, user.Role);

        // Get patient or doctor ID if applicable by querying the database directly
        int? patientId = null;
        int? doctorId = null;

        if (user.Role == "Patient")
        {
            var patient = await _context.Patients.FirstOrDefaultAsync(p => p.UserId == user.Id);
            patientId = patient?.Id;
        }
        else if (user.Role == "Doctor")
        {
            var doctor = await _context.Doctors.FirstOrDefaultAsync(d => d.UserId == user.Id);
            doctorId = doctor?.Id;
        }

        return new LoginResponseDto
        {
            Token = token,
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Role = user.Role,
            UserId = user.Id,
            PatientId = patientId,
            DoctorId = doctorId
        };
    }

    public async Task<LoginResponseDto> RegisterAsync(RegisterDto registerDto)
    {
        var existingUsers = await _userRepository.FindAsync(u => u.Email == registerDto.Email);
        if (existingUsers.Any())
        {
            throw new InvalidOperationException("Email already exists");
        }

        var user = new User
        {
            Email = registerDto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(registerDto.Password),
            FirstName = registerDto.FirstName,
            LastName = registerDto.LastName,
            PhoneNumber = registerDto.PhoneNumber,
            Role = registerDto.Role,
            CreatedAt = DateTime.UtcNow,
            IsActive = true
        };

        await _userRepository.AddAsync(user);

        // Create Patient or Doctor record based on role
        int? patientId = null;
        int? doctorId = null;

        if (registerDto.Role == "Patient")
        {
            var patient = new Patient
            {
                UserId = user.Id,
                DateOfBirth = DateTime.UtcNow.AddYears(-30), // Default age
                Gender = "Not Specified",
                Address = "",
                BloodGroup = "",
                EmergencyContact = "",
                MedicalHistory = ""
            };
            _context.Patients.Add(patient);
            await _context.SaveChangesAsync();
            patientId = patient.Id;
        }
        else if (registerDto.Role == "Doctor")
        {
            // Get a default department (assuming department with Id 1 exists)
            var defaultDepartment = await _context.Departments.FirstOrDefaultAsync();
            if (defaultDepartment == null)
            {
                // Create a default department if none exists
                defaultDepartment = new Department
                {
                    Name = "General Medicine",
                    Description = "General medical services"
                };
                _context.Departments.Add(defaultDepartment);
                await _context.SaveChangesAsync();
            }

            var doctor = new Doctor
            {
                UserId = user.Id,
                Specialization = "General Physician",
                Qualification = "MBBS",
                ExperienceYears = 0,
                ConsultationFee = "500",
                DepartmentId = defaultDepartment.Id,
                LicenseNumber = "",
                AvailableHours = "9:00 AM - 5:00 PM"
            };
            _context.Doctors.Add(doctor);
            await _context.SaveChangesAsync();
            doctorId = doctor.Id;
        }

        var token = GenerateJwtToken(user.Id, user.Email, user.Role);

        return new LoginResponseDto
        {
            Token = token,
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Role = user.Role,
            UserId = user.Id,
            PatientId = patientId,
            DoctorId = doctorId
        };
    }

    public string GenerateJwtToken(int userId, string email, string role)
    {
        var jwtKey = _configuration["Jwt:Key"] ?? throw new InvalidOperationException("JWT Key not configured");
        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, userId.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, email),
            new Claim(ClaimTypes.Role, role),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
