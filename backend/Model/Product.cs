using System.ComponentModel.DataAnnotations;

public class Product
{
    [Key]
    public string ProductId { get; set; }
    public string ProductNameTh { get; set; }
    public string ProductNameEn { get; set; }
    public decimal PricePerUnit { get; set; }
    public string? ImageUrl { get; set; }
    public DateTime? CreatedDate { get; set; }
    public string? CreatedBy { get; set; }
    public DateTime? UpdatedDate { get; set; }
    public string? UpdatedBy { get; set; }
    public bool IsActive { get; set; }
    public Stock Stocks { get; set; }
}
