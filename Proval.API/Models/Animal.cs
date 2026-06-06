namespace Proval.API.Models;

public class Animal
{
    public int AnimalId { get; set; }
    public string AnimalNameEn { get; set; } = null!;
    public string AnimalNameAr { get; set; } = null!;

    public ICollection<ProductAnimal> ProductAnimals { get; set; } = [];
}
