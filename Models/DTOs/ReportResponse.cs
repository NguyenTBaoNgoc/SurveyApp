namespace SurveyApp.Backend.Models.DTOs
{
    // DTO này dùng để gửi dữ liệu về, nhưng chủ yếu là để làm cơ sở cho Excel
    public class ReportResponse
    {
        public int QuestionId { get; set; }
        public string QuestionContent { get; set; }
        public string AnswerText { get; set; }
        public string UserEmail { get; set; }
        public DateTime CompletedTime { get; set; }
    }
}