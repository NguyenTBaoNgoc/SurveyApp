namespace SurveyApp.Backend.Models.DTOs
{
    public class ResetPasswordRequest
    {
        public string Email { get; set; }
        public string NewPassword { get; set; }
    }
}