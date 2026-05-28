using GACT.Api.Data;
using GACT.Api.DTOs;
using GACT.Api.Enums;
using GACT.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GACT.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SchedulingsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public SchedulingsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SchedulingDto>>> GetSchedulings()
        {
            return await _context.Schedulings
                .Include(s => s.Room)
                .Select(s => new SchedulingDto
                {
                    Id = s.Id,
                    RoomId = s.RoomId,
                    RoomNumber = s.Room != null ? s.Room.Number : string.Empty,
                    RoomLocation = s.Room != null ? s.Room.Location.ToString() : string.Empty,
                    Date = s.Date,
                    Period = (int)s.Period,
                    PeriodName = s.Period.ToString()
                }).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<SchedulingDto>> GetScheduling(int id)
        {
            var scheduling = await _context.Schedulings
                .Include(s => s.Room)
                .FirstOrDefaultAsync(s => s.Id == id);

            if (scheduling == null)
            {
                return NotFound();
            }

            return new SchedulingDto
            {
                Id = scheduling.Id,
                RoomId = scheduling.RoomId,
                RoomNumber = scheduling.Room != null ? scheduling.Room.Number : string.Empty,
                RoomLocation = scheduling.Room != null ? scheduling.Room.Location.ToString() : string.Empty,
                Date = scheduling.Date,
                Period = (int)scheduling.Period,
                PeriodName = scheduling.Period.ToString()
            };
        }

        [HttpPost]
        public async Task<ActionResult<SchedulingDto>> PostScheduling(SchedulingDto schedulingDto)
        {
            var scheduling = new Scheduling
            {
                RoomId = schedulingDto.RoomId,
                Date = schedulingDto.Date,
                Period = (SchedulingPeriod)schedulingDto.Period
            };

            _context.Schedulings.Add(scheduling);
            await _context.SaveChangesAsync();

            schedulingDto.Id = scheduling.Id;
            
            var room = await _context.Rooms.FindAsync(scheduling.RoomId);
            schedulingDto.RoomNumber = room?.Number ?? string.Empty;
            schedulingDto.RoomLocation = room?.Location.ToString() ?? string.Empty;
            schedulingDto.PeriodName = scheduling.Period.ToString();

            return CreatedAtAction(nameof(GetScheduling), new { id = scheduling.Id }, schedulingDto);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutScheduling(int id, SchedulingDto schedulingDto)
        {
            if (id != schedulingDto.Id)
            {
                return BadRequest();
            }

            var scheduling = await _context.Schedulings.FindAsync(id);
            if (scheduling == null)
            {
                return NotFound();
            }

            scheduling.RoomId = schedulingDto.RoomId;
            scheduling.Date = schedulingDto.Date;
            scheduling.Period = (SchedulingPeriod)schedulingDto.Period;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SchedulingExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteScheduling(int id)
        {
            var scheduling = await _context.Schedulings.FindAsync(id);
            if (scheduling == null)
            {
                return NotFound();
            }

            _context.Schedulings.Remove(scheduling);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool SchedulingExists(int id)
        {
            return _context.Schedulings.Any(e => e.Id == id);
        }
    }
}
