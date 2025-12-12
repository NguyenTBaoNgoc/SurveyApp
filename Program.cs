using Microsoft.EntityFrameworkCore;
using SurveyApp.Backend.Data;

var builder = WebApplication.CreateBuilder(args);

// ==========================================
// A. PHẦN KHAI BÁO DỊCH VỤ (SERVICES)
// ==========================================

// 1. Đăng ký kết nối SQL Server
// Nó sẽ đọc chuỗi kết nối từ appsettings.json
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Đăng ký Controller và cấu hình JSON
// ReferenceHandler.IgnoreCycles: Để tránh lỗi vòng lặp khi Survey lồng Group lồng Question...
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
    });

// 3. Cấu hình Swagger (Giao diện test API)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 4. Cấu hình CORS (Để React Native/Web gọi được API mà không bị chặn)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        b => b.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});

var app = builder.Build();

// ==========================================
// B. PHẦN PIPELINE (XỬ LÝ REQUEST)
// ==========================================

// Nếu đang chạy ở môi trường Dev thì bật Swagger lên
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(); // Giao diện web để test API
}

// Kích hoạt CORS (Phải đặt trước Authorization)
app.UseCors("AllowAll");

// Chuyển hướng HTTPS (Có thể comment dòng này nếu test trên Mobile bị lỗi chứng chỉ SSL)
app.UseHttpsRedirection();

app.UseAuthorization();

// Tự động tìm và map các file trong thư mục Controllers
app.MapControllers();

app.Run();