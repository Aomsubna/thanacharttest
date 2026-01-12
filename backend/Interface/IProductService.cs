public interface IProductService
{
    Task<List<ProductUser>> GetProduct();
    Task<string> CheckOut(List<SelectedProductUser> selectedProductUser);
}