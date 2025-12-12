using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace SurveyApp.Backend.Models
{
    [Table("Option")]
    public class AnswerOption
    {
        [Key]
        public int OptionID { get; set; }
        public string? Text { get; set; }

        public int QuestionID { get; set; }
        [JsonIgnore]
        [ForeignKey("QuestionID")]
        public Question? Question { get; set; }
        public int OrderIndex { get; set; } // Mới
    }
}