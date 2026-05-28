using GACT.Api.Enums;
using System.ComponentModel.DataAnnotations;

namespace GACT.Api.Models
{
    public class Room
    {
        public int Id { get; set; }
        
        [Required]
        public string Number { get; set; } = string.Empty;
        
        [Required]
        public RoomLocation Location { get; set; }
    }
}
