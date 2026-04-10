using System.Text.Json.Serialization;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using ToDo.API.Data;
using ToDo.API.DTOs;
using ToDo.API.Middleware;
using ToDo.API.Services;
using ToDo.API.Validators;

var builder = WebApplication.CreateBuilder(args);

// Controllers — serialize enums as strings throughout the API
builder.Services.AddControllers()
    .AddJsonOptions(o => o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

// EF Core + SQLite
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")
        ?? "Data Source=todos.db"));

// Services
builder.Services.AddScoped<ITodoService, TodoService>();

// FluentValidation
builder.Services.AddScoped<IValidator<CreateTodoDto>, CreateTodoDtoValidator>();
builder.Services.AddScoped<IValidator<UpdateTodoDto>, UpdateTodoDtoValidator>();

// Swagger — show enum names instead of integers
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "ToDo API", Version = "v1" });
    c.UseInlineDefinitionsForEnums();
});

// CORS — allow the Vite dev server and the VS launch URLs
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5145", "https://localhost:7004")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Auto-apply migrations on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

app.UseMiddleware<GlobalExceptionMiddleware>();
app.UseCors("FrontendPolicy");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapControllers();
app.Run();

public partial class Program { }
