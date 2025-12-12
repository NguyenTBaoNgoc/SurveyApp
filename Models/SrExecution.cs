using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SurveyApp.Backend.Models
{
    [Table("SrExecution")]
    public class SrExecution : BaseEntity
    {
        [Key]
        public int SrExecutionID { get; set; }
        public string? Name { get; set; }
        public DateTime? Start_date { get; set; }
        public DateTime? End_date { get; set; }
        public int Status { get; set; }

        public int SurveyID { get; set; }
        [ForeignKey("SurveyID")]
        public Survey? Survey { get; set; }
    }
}