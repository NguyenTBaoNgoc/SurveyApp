namespace SurveyApp.Backend.Models
{
    public class BaseEntity
    {
        public DateTime? Create_date { get; set; } = DateTime.Now;
        public DateTime? Update_date { get; set; }
        public string? Create_User { get; set; }
        public string? Update_User { get; set; }
    }
}