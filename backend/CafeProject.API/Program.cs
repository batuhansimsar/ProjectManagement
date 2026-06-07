using CafeProject.Business.Services;
using CafeProject.Core.Interfaces;
using CafeProject.DataAccess.Context;
using CafeProject.DataAccess.Repositories;
using Microsoft.EntityFrameworkCore;

AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);
var builder = WebApplication.CreateBuilder(args);

// CORS - React frontend için
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// PostgreSQL Veritabanı Kaydı
builder.Services.AddDbContext<CafeDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("PostgreSql")));

// Repository'ler
builder.Services.AddScoped<IProjeRepository, ProjeRepository>();
builder.Services.AddScoped<IGorevRepository, GorevRepository>();
builder.Services.AddScoped<IEkipUyesiRepository, EkipUyesiRepository>();
builder.Services.AddScoped<IButceKalemiRepository, ButceKalemiRepository>();
builder.Services.AddScoped<IMilestoneRepository, MilestoneRepository>();

// Servisler
builder.Services.AddScoped<IProjeService, ProjeService>();
builder.Services.AddScoped<IGorevService, GorevService>();
builder.Services.AddScoped<IEkipUyesiService, EkipUyesiService>();
builder.Services.AddScoped<IButceKalemiService, ButceKalemiService>();
builder.Services.AddScoped<IMilestoneService, MilestoneService>();

builder.Services.AddControllers()
    .AddJsonOptions(opt =>
    {
        opt.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
    });
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "☕ Kafe Proje Yönetim API", Version = "v1" });
});

var app = builder.Build();

// Database Ensure Created (Otomatik veritabanı oluşturma ve seed verisi)
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<CafeDbContext>();
    await dbContext.Database.EnsureCreatedAsync();
}

app.UseSwagger();
app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "Kafe Proje API v1"));

app.UseCors("AllowReact");
app.UseAuthorization();
app.MapControllers();

app.Run();
