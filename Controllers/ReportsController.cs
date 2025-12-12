using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SurveyApp.Backend.Data;
using OfficeOpenXml; 
using OfficeOpenXml.Style;

namespace SurveyApp.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReportsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("export-execution/{executionId}")]
        public async Task<IActionResult> ExportSurveyExecution(int executionId)
        {
            var execution = await _context.SrExecutions
                .Where(e => e.SrExecutionID == executionId)
                .Include(e => e.Survey)
                    .ThenInclude(s => s.Groups)
                        .ThenInclude(g => g.Questions.OrderBy(q => q.OrderIndex)) 
                .FirstOrDefaultAsync();

            if (execution == null)
            {
                return NotFound(new { message = "Không tìm thấy đợt khảo sát này." });
            }

            var allQuestions = execution.Survey.Groups
                .SelectMany(g => g.Questions)
                .OrderBy(q => q.GroupID) 
                .ThenBy(q => q.OrderIndex) 
                .ToList();

            if (!allQuestions.Any())
            {
                 return NotFound(new { message = "Khảo sát này chưa có câu hỏi nào." });
            }

            var allResponses = await _context.Responses
                .Where(r => r.UsExecution.SrExecutionID == executionId)
                .Include(r => r.UsExecution)
                    .ThenInclude(ue => ue.User)
                .Include(r => r.Option)
                .ToListAsync();

            var groupedResponses = allResponses
                .GroupBy(r => r.UsExecutionID)
                .ToDictionary(g => g.Key, g => g.ToList());
            
            // ===========================================
            // BẮT ĐẦU XUẤT EXCEL
            // ===========================================
            ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
            
            using (var package = new ExcelPackage())
            {
                var worksheet = package.Workbook.Worksheets.Add($"Bao_cao_Dot_{executionId}");
                int col = 1;

                // 5. VIẾT HEADER CỐ ĐỊNH (Cột đầu tiên)
                worksheet.Cells[1, col++].Value = "Thời gian hoàn thành";
                worksheet.Cells[1, col++].Value = "UserID";
                worksheet.Cells[1, col++].Value = "Email/Người trả lời";
                
                // 6. VIẾT HEADER ĐỘNG (Tên các câu hỏi)
                var questionMap = new Dictionary<int, int>(); 
                foreach (var q in allQuestions)
                {
                    worksheet.Cells[1, col].Value = $"{q.GroupID}-{q.QuestionID}. {q.Content}";
                    questionMap[q.QuestionID] = col;
                    col++;
                }

                // 7. GHI DỮ LIỆU VÀO CÁC Ô
                int row = 2;
                foreach (var (usExecutionId, responses) in groupedResponses)
                {
                    var firstResponse = responses.First();
                    var userExecution = firstResponse.UsExecution;
                    var user = userExecution.User;
                    
                    // Ghi dữ liệu cố định
                    worksheet.Cells[row, 1].Value = userExecution.Completed_time?.ToString("dd/MM/yyyy HH:mm:ss");
                    worksheet.Cells[row, 2].Value = userExecution.UserID;
                    worksheet.Cells[row, 3].Value = user.FullName ?? user.Email;

                    // Ghi câu trả lời vào cột tương ứng
                    foreach (var response in responses)
                    {
                        if (questionMap.ContainsKey(response.QuestionID))
                        {
                            int targetCol = questionMap[response.QuestionID];
                            string answer = response.TextAnswer ?? response.Option?.Text ?? "";
                            worksheet.Cells[row, targetCol].Value = answer;
                        }
                    }
                    row++;
                }

                // 8. Style Header (Làm đẹp)
                using (var range = worksheet.Cells[1, 1, 1, col - 1])
                {
                    range.Style.Font.Bold = true;
                    range.Style.Fill.PatternType = ExcelFillStyle.Solid;
                    
                    // DÒNG ĐÃ SỬA LỖI CUỐI: Dùng SetColor(A, R, G, B) - 255 là Alpha (Không trong suốt)
                    range.Style.Fill.BackgroundColor.SetColor(255, 211, 211, 211); 
                    
                    range.Style.Border.BorderAround(ExcelBorderStyle.Thin);
                    range.Style.WrapText = true; 
                }
                
                // 9. Tự động chỉnh độ rộng cột
                worksheet.Cells[worksheet.Dimension.Address].AutoFitColumns(10, 50);

                // 10. Trả về File
                var fileBytes = package.GetAsByteArray();
                string fileName = $"Bao_cao_Khao_sat_{execution.SrExecutionID}_{DateTime.Now:yyyyMMdd_HHmm}.xlsx";

                return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
            }
        }
    }
}