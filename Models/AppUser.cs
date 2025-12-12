using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SurveyApp.Backend.Models
{
    [Table("User")] // Map vào bảng [User] trong SQL
    public class AppUser : BaseEntity
    {
        [Key]
        public int UserID { get; set; }
        public string? FullName { get; set; }
        public string? Email { get; set; }
        public int Status { get; set; } = 1;
        public string? PasswordHash { get; set; } // Mới
        public string Role { get; set; } = "User"; // Mới
        public string? ResetToken { get; set; } // Mới thêm
         public DateTime? ResetTokenExpiry { get; set; } // Mới thêm
    }
}