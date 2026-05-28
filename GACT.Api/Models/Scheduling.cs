using GACT.Api.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GACT.Api.Models
{
    public class Scheduling
    {
        public int Id { get; set; }
        
        [Required]
        public int RoomId { get; set; }
        
        [ForeignKey("RoomId")]
        public Room? Room { get; set; }
        
        [Required]
        public DateTime Date { get; set; }
        
        [Required]
        public SchedulingPeriod Period { get; set; }
    }
}
