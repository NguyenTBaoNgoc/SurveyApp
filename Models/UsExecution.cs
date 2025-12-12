using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SurveyApp.Backend.Models
{
    [Table("UsExecution")]
    public class UsExecution : BaseEntity
    {
        [Key]
        public int UsExecutionID { get; set; }
        public int Status { get; set; }
        public DateTime? Start_time { get; set; }
        public DateTime? Completed_time { get; set; }
        public double? Progress { get; set; }

        public int SrExecutionID { get; set; }
        [ForeignKey("SrExecutionID")]
        public SrExecution? SrExecution { get; set; }

        public int UserID { get; set; }
        [ForeignKey("UserID")]
        public AppUser? User { get; set; }
    }
}