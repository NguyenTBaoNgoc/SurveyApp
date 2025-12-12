namespace SurveyApp.Backend.Models.DTOs
{
    // Cấu trúc dữ liệu Frontend gửi lên
    public class SurveySubmitDto
    {
        public int UserId { get; set; }
        public int SurveyId { get; set; }
        public List<AnswerDto> Answers { get; set; } = new List<AnswerDto>();
    }

    public class AnswerDto
    {
        public int QuestionId { get; set; }
        public int? OptionId { get; set; } // Nếu là trắc nghiệm thì có ID này
        public string? TextAnswer { get; set; } // Nếu là tự luận thì có chữ này
    }
}