namespace SmartClinic.Core.Entities;

public class Doctor
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Specialization { get; set; } = string.Empty;
    public string LicenseNumber { get; set; } = string.Empty;
    public int DepartmentId { get; set; }
    public string Qualification { get; set; } = string.Empty;
    public int ExperienceYears { get; set; }
    public string ConsultationFee { get; set; } = string.Empty;
    public string AvailableHours { get; set; } = string.Empty;

    // Navigation properties
    public User User { get; set; } = null!;
    public Department Department { get; set; } = null!;
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public ICollection<Prescription> Prescriptions { get; set; } = new List<Prescription>();
}
