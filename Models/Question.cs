using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace SurveyApp.Backend.Models
{
    [Table("Question")]
    public class Question : BaseEntity
    {
        [Key]
        public int QuestionID { get; set; }
        public string? Content { get; set; }
        public string? TypeQuestion { get; set; } // SingleChoice, MultiChoice, Text

        public int GroupID { get; set; }
        [JsonIgnore]
        [ForeignKey("GroupID")]
        public QuestionGroup? Group { get; set; }

        public int OrderIndex { get; set; } // Mới
        public bool IsRequired { get; set; } = true; // Mới

        public ICollection<AnswerOption> Options { get; set; } = new List<AnswerOption>();
    }
}