using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SurveyApp.Backend.Data;
using SurveyApp.Backend.Models;
using SurveyApp.Backend.Models.DTOs; // Quan trọng: Để nhận diện SurveySubmitDto

namespace SurveyApp.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SurveysController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SurveysController(AppDbContext context)
        {
            _context = context;
        }

        // ==========================================
        // 1. API lấy danh sách bài khảo sát
        // GET: api/surveys
        // ==========================================
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Survey>>> GetSurveys()
        {
            return await _context.Surveys
                .OrderByDescending(s => s.Create_date)
                .ToListAsync();
        }

        // ==========================================
        // 2. API lấy chi tiết bài khảo sát (Kèm câu hỏi & đáp án)
        // GET: api/surveys/5
        // ==========================================
        [HttpGet("{id}")]
        public async Task<ActionResult<Survey>> GetSurveyDetail(int id)
        {
            var survey = await _context.Surveys
                .Where(s => s.SurveyID == id)
                .Include(s => s.Groups)
                    .ThenInclude(g => g.Questions)
                        .ThenInclude(q => q.Options)
                .FirstOrDefaultAsync();

            if (survey == null)
            {
                return NotFound(new { message = "Không tìm thấy bài khảo sát này" });
            }

            return Ok(survey);
        }

        // ==========================================
        // 3. API NỘP BÀI (MỚI THÊM)
        // POST: api/surveys/submit
        // ==========================================
        [HttpPost("submit")]
        public async Task<IActionResult> SubmitSurvey([FromBody] SurveySubmitDto request)
        {
            // A. Tìm đợt khảo sát (SrExecution) đang mở cho bài Survey này
            // Lấy đợt mới nhất đang có Status = 1 (Active)
            var execution = await _context.SrExecutions
                .Where(x => x.SurveyID == request.SurveyId && x.Status == 1)
                .OrderByDescending(x => x.Create_date)
                .FirstOrDefaultAsync();

            if (execution == null)
            {
                return BadRequest(new { message = "Hiện không có đợt khảo sát nào mở cho bài này!" });
            }

            // B. Tạo lượt làm bài (UsExecution)
            var userExecution = new UsExecution
            {
                SrExecutionID = execution.SrExecutionID,
                UserID = request.UserId,
                Start_time = DateTime.Now,
                Completed_time = DateTime.Now, // Coi như nộp là xong luôn
                Status = 1, // 1: Hoàn thành
                Progress = 100
            };

            _context.UsExecutions.Add(userExecution);
            await _context.SaveChangesAsync(); // Lưu để lấy ID vừa sinh ra

            // C. Lưu chi tiết từng câu trả lời (Response)
            if (request.Answers != null && request.Answers.Count > 0)
            {
                foreach (var ans in request.Answers)
                {
                    var response = new Response
                    {
                        UsExecutionID = userExecution.UsExecutionID,
                        QuestionID = ans.QuestionId,
                        OptionID = ans.OptionId, // Null nếu là tự luận
                        TextAnswer = ans.TextAnswer, // Null nếu là trắc nghiệm
                        Submitted = true
                    };
                    _context.Responses.Add(response);
                }
                await _context.SaveChangesAsync();
            }

            return Ok(new 
            { 
                message = "Nộp bài thành công!", 
                executionId = userExecution.UsExecutionID 
            });
        }
    }
}