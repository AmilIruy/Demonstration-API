using System.ComponentModel.DataAnnotations;

namespace GACT.Api.Models
{
    public class Course
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        public int Year { get; set; }

        public ICollection<Student> Students { get; set; } = new List<Student>();
    }
}
