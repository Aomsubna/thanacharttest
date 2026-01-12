using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class Stock
{
    [Key, ForeignKey("Product")]
    public string ProductId { get; set; }
    public int Quantity { get; set; }
    public DateTime? CreatedDate { get; set; }
    public string? CreatedBy { get; set; }
    public DateTime? UpdatedDate { get; set; }
    public string? UpdatedBy { get; set; }
    public bool? IsActive { get; set; }
    public Product Product { get; set; }
}