using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace SurveyApp.Backend.Models
{
    [Table("Group")]
    public class QuestionGroup : BaseEntity
    {
        [Key]
        public int GroupID { get; set; }
        public string? Name { get; set; }
        
        public int SurveyID { get; set; }
        [JsonIgnore]
        [ForeignKey("SurveyID")]
        public Survey? Survey { get; set; }
        public int OrderIndex { get; set; } // Mới

       public ICollection<Question> Questions { get; set; } = new List<Question>();
    }
}