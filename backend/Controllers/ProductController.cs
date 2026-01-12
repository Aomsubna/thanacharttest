using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("[controller]")]
public class ProductController : ControllerBase
{
    private readonly IProductService _productService;

    public ProductController(IProductService productService)
    {
        _productService = productService;
    }

    [HttpGet("getProduct")]
    public async Task<IActionResult> GetProduct()
    {
        return Ok(await _productService.GetProduct());
    }

    [HttpPost("checkOut")]
    public async Task<IActionResult> CheckOut(List<SelectedProductUser> selectedProductUser)
    {
        return Ok(await _productService.CheckOut(selectedProductUser));
    }
}