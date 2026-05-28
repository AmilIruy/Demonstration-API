using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GACT.Api.Models
{
    public class Student
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(150)]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        [StringLength(14)]
        public string CPF { get; set; } = string.Empty;
        
        [StringLength(50)]
        public string MaritalStatus { get; set; } = string.Empty;
        
        [StringLength(100)]
        public string Nationality { get; set; } = string.Empty;
        
        [Required]
        public DateTime BirthDate { get; set; }

        [Required]
        public int CourseId { get; set; }
        
        [ForeignKey("CourseId")]
        public Course? Course { get; set; }
    }
}
