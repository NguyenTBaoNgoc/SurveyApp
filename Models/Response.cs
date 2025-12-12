using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SurveyApp.Backend.Models
{
    [Table("Response")]
    public class Response : BaseEntity
    {
        [Key]
        public int ResponseID { get; set; }
        public string? TextAnswer { get; set; }
        public bool? Submitted { get; set; }

        public int UsExecutionID { get; set; }
        [ForeignKey("UsExecutionID")]
        public UsExecution? UsExecution { get; set; }

        public int QuestionID { get; set; }
        [ForeignKey("QuestionID")]
        public Question? Question { get; set; }

        public int? OptionID { get; set; }
        [ForeignKey("OptionID")]
        public AnswerOption? Option { get; set; }
    }
}