using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// builder.Services.AddDbContext<AppDbContext>(options =>
//     options.UseInMemoryDatabase("DbInMemory"));
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy =>
        {
            policy
                .AllowAnyOrigin()
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});
// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddScoped<IProductService, ProductService>();
var app = builder.Build();
// using (var scope = app.Services.CreateScope())
// {
//     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

//     if (!db.Products.Any())
//     {
//         db.Stock.AddRange(
//             new Stock { ProductId = "A01", Quantity = 1 },
//             new Stock { ProductId = "A02", Quantity = 2 },
//             new Stock { ProductId = "A03", Quantity = 3 },
//             new Stock { ProductId = "A04", Quantity = 4 },
//             new Stock { ProductId = "A05", Quantity = 2 },
//             new Stock { ProductId = "A06", Quantity = 1 }
//         );
//         db.SaveChanges();
//     }
// }
// using (var scope = app.Services.CreateScope())
// {
//     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

//     if (!db.Products.Any())
//     {
//         db.Products.AddRange(
//             new Product { ProductId = "A01", ProductNameTh = "สินค้าที่ 1", ProductNameEn = "Item 1", PricePerUnit = 20 },
//             new Product { ProductId = "A02", ProductNameTh = "สินค้าที่ 2", ProductNameEn = "Item 2", PricePerUnit = 30 },
//             new Product { ProductId = "A03", ProductNameTh = "สินค้าที่ 3", ProductNameEn = "Item 3", PricePerUnit = 50 },
//             new Product { ProductId = "A04", ProductNameTh = "สินค้าที่ 4", ProductNameEn = "Item 4", PricePerUnit = 100 },
//             new Product { ProductId = "A05", ProductNameTh = "สินค้าที่ 5", ProductNameEn = "Item 5", PricePerUnit = 150 },
//             new Product { ProductId = "A06", ProductNameTh = "สินค้าที่ 6", ProductNameEn = "Item 6", PricePerUnit = 200 }
//         );
//         db.SaveChanges();
//     }
// }



// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseStaticFiles();
app.UseHttpsRedirection();
app.UseCors("AllowAll");
app.UseAuthorization();
app.MapControllers();
app.Run();
