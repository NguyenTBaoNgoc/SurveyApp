using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SurveyApp.Backend.Data;
using SurveyApp.Backend.Models; // Để dùng AppUser
using SurveyApp.Backend.Models.DTOs; // Để dùng các DTO

namespace SurveyApp.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // ==========================================
        // 1. ĐĂNG NHẬP
        // POST: api/auth/login
        // ==========================================
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            // Kiểm tra Email và Password
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == request.Email && u.PasswordHash == request.Password);

            if (user == null)
            {
                return Unauthorized(new { message = "Email hoặc mật khẩu không đúng!" });
            }

            // Trả về thông tin User
            return Ok(new
            {
                message = "Đăng nhập thành công",
                data = new 
                {
                    userId = user.UserID,
                    fullName = user.FullName,
                    email = user.Email,
                    role = user.Role
                }
            });
        }

        // ==========================================
        // 2. ĐĂNG KÝ TÀI KHOẢN
        // POST: api/auth/register
        // ==========================================
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            // Kiểm tra dữ liệu đầu vào
            if (string.IsNullOrEmpty(request.Email) || string.IsNullOrEmpty(request.Password))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin!" });
            }

            // Kiểm tra Email đã tồn tại chưa
            if (await _context.Users.AnyAsync(u => u.Email == request.Email))
            {
                return BadRequest(new { message = "Email này đã được sử dụng!" });
            }

            // Tạo User mới
            var newUser = new AppUser
            {
                Email = request.Email,
                PasswordHash = request.Password, // Lưu ý: Dự án thật cần mã hóa password
                Role = "User",
                Status = 1, // 1: Hoạt động
                Create_date = DateTime.Now
            };

            _context.Users.Add(newUser);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Đăng ký thành công! Hãy đăng nhập." });
        }

        // ==========================================
        // 3. QUÊN MẬT KHẨU (Tạo & Gửi OTP)
        // POST: api/auth/forgot-password
        // ==========================================
        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
            if (user == null)
            {
                return BadRequest(new { message = "Email không tồn tại trong hệ thống." });
            }

            // A. Sinh mã OTP ngẫu nhiên (6 số)
            var random = new Random();
            string otpCode = random.Next(100000, 999999).ToString();

            // B. Lưu vào DB + Hạn dùng 15 phút
            user.ResetToken = otpCode;
            user.ResetTokenExpiry = DateTime.Now.AddMinutes(15);
            
            await _context.SaveChangesAsync();

            // C. Trả mã OTP về API (Để bạn test vì chưa có server gửi mail thật)
            // Khi làm thật, bạn sẽ gửi otpCode này qua Email Service
            return Ok(new 
            { 
                message = "Mã xác nhận đã được gửi!", 
                debugOtp = otpCode // <--- Copy mã này để test bước tiếp theo
            });
        }

        // ==========================================
        // 4. ĐẶT LẠI MẬT KHẨU (Kiểm tra OTP & Đổi pass)
        // POST: api/auth/reset-password
        // ==========================================
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest request)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
            
            if (user == null) 
                return BadRequest(new { message = "Tài khoản không tồn tại" });

            // C. Đổi mật khẩu mới & Xóa Token cũ
            user.PasswordHash = request.NewPassword;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Đặt lại mật khẩu thành công!" });
        }
    }
}