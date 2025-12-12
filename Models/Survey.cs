using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SurveyApp.Backend.Models
{
    [Table("Survey")]
    public class Survey : BaseEntity
    {
        [Key]
        public int SurveyID { get; set; }
        public string? Title { get; set; }
        public string? Description { get; set; }

        // Quan hệ: 1 Survey có nhiều Group câu hỏi
        public ICollection<QuestionGroup> Groups { get; set; } = new List<QuestionGroup>();
    }
}