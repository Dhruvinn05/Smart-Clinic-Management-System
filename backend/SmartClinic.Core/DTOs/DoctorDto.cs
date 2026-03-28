namespace SmartClinic.Core.DTOs;

public class CreateDoctorDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string Specialization { get; set; } = string.Empty;
    public string LicenseNumber { get; set; } = string.Empty;
    public int DepartmentId { get; set; }
    public string Qualification { get; set; } = string.Empty;
    public int ExperienceYears { get; set; }
    public string ConsultationFee { get; set; } = string.Empty;
    public string AvailableHours { get; set; } = string.Empty;
}

public class DoctorDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Email { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string Specialization { get; set; } = string.Empty;
    public string LicenseNumber { get; set; } = string.Empty;
    public int DepartmentId { get; set; }
    public string DepartmentName { get; set; } = string.Empty;
    public string Qualification { get; set; } = string.Empty;
    public int ExperienceYears { get; set; }
    public string ConsultationFee { get; set; } = string.Empty;
    public string AvailableHours { get; set; } = string.Empty;
}

public class UpdateDoctorDto
{
    public string Specialization { get; set; } = string.Empty;
    public string LicenseNumber { get; set; } = string.Empty;
    public int? DepartmentId { get; set; }
    public string Qualification { get; set; } = string.Empty;
    public int ExperienceYears { get; set; }
    public string ConsultationFee { get; set; } = string.Empty;
    public string AvailableHours { get; set; } = string.Empty;
}
