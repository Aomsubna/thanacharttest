using Microsoft.EntityFrameworkCore;

public class ProductService : IProductService
{
    private readonly AppDbContext _db;
    public ProductService(AppDbContext db)
    {
        _db = db;
    }
    public async Task<string> CheckOut(List<SelectedProductUser> selectedProductUser)
    {
        var productIds = selectedProductUser.Select(p => p.Product.ProductId).ToList();

        var stocks = await _db.Stocks
            .Where(s => productIds.Contains(s.ProductId))
            .ToListAsync();

        foreach (var item in selectedProductUser)
        {
            var stock = stocks.FirstOrDefault(s => s.ProductId == item.Product.ProductId);

            if (stock == null)
                throw new Exception($"Stock not found for product {item.Product.ProductId}");

            if (stock.Quantity < item.Quantity)
                throw new Exception($"Stock not enough for product {item.Product.ProductId}");
        }

        foreach (var item in selectedProductUser)
        {
            var stock = stocks.First(s => s.ProductId == item.Product.ProductId);
            stock.Quantity -= item.Quantity;
        }

        await _db.SaveChangesAsync();
        var total = selectedProductUser.Sum(p =>
        p.Product.PricePerUnit * p.Quantity
        );
        return total.ToString();
    }

    public async Task<List<ProductUser>> GetProduct()
    {
        var products = await _db.Products
        .Include(p => p.Stocks)
        .ToListAsync();

        return products.Select(p => new ProductUser
        {
            ProductId = p.ProductId,
            ProductNameTh = p.ProductNameTh,
            ProductNameEn = p.ProductNameEn,
            PricePerUnit = p.PricePerUnit,
            ImageUrl = p.ImageUrl,
            Quantity = p.Stocks?.Quantity ?? 0
        }).ToList();
        // var result = await _db.Products
        //         .Select(p => new ProductUser
        //         {
        //             ProductId = p.ProductId,
        //             ProductNameTh = p.ProductNameTh,
        //             ProductNameEn = p.ProductNameEn,
        //             PricePerUnit = p.PricePerUnit,
        //             Quantity = p.Stocks.Quantity
        //         })
        //         .ToListAsync();
        // return result;
    }
}