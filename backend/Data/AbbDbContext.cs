using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> opts) : base(opts) { }
    public DbSet<Product> Products { get; set; }
    public DbSet<Stock> Stocks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>()
            .HasKey(c => c.ProductId);

        modelBuilder.Entity<Stock>()
            .HasKey(p => p.ProductId);

        modelBuilder.Entity<Stock>()
            .HasOne(p => p.Product)
            .WithOne(c => c.Stocks)
            .HasForeignKey<Stock>(p => p.ProductId);
    }
}