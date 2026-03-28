using SmartClinic.Core.DTOs;

namespace SmartClinic.Core.Interfaces;

public interface IAuthService
{
    Task<LoginResponseDto> LoginAsync(LoginDto loginDto);
    Task<LoginResponseDto> RegisterAsync(RegisterDto registerDto);
    string GenerateJwtToken(int userId, string email, string role);
}
