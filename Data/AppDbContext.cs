using Microsoft.EntityFrameworkCore;
using SurveyApp.Backend.Models;

namespace SurveyApp.Backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // Khai báo các bảng
        public DbSet<AppUser> Users { get; set; }
        public DbSet<Survey> Surveys { get; set; }
        public DbSet<QuestionGroup> Groups { get; set; }
        public DbSet<Question> Questions { get; set; }
        public DbSet<AnswerOption> Options { get; set; }
        public DbSet<SrExecution> SrExecutions { get; set; }
        public DbSet<UsExecution> UsExecutions { get; set; }
        public DbSet<Response> Responses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Cấu hình thêm nếu cần (VD: Xử lý xóa cascade)
            base.OnModelCreating(modelBuilder);
        }
    }
}