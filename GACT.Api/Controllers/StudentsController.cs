using GACT.Api.Data;
using GACT.Api.DTOs;
using GACT.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GACT.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public StudentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<StudentDto>>> GetStudents()
        {
            return await _context.Students
                .Include(s => s.Course)
                .Select(s => new StudentDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    CPF = s.CPF,
                    MaritalStatus = s.MaritalStatus,
                    Nationality = s.Nationality,
                    BirthDate = s.BirthDate,
                    CourseId = s.CourseId,
                    CourseName = s.Course != null ? s.Course.Name : string.Empty
                }).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<StudentDto>> GetStudent(int id)
        {
            var student = await _context.Students
                .Include(s => s.Course)
                .FirstOrDefaultAsync(s => s.Id == id);

            if (student == null)
            {
                return NotFound();
            }

            return new StudentDto
            {
                Id = student.Id,
                Name = student.Name,
                CPF = student.CPF,
                MaritalStatus = student.MaritalStatus,
                Nationality = student.Nationality,
                BirthDate = student.BirthDate,
                CourseId = student.CourseId,
                CourseName = student.Course != null ? student.Course.Name : string.Empty
            };
        }

        [HttpPost]
        public async Task<ActionResult<StudentDto>> PostStudent(StudentDto studentDto)
        {
            var student = new Student
            {
                Name = studentDto.Name,
                CPF = studentDto.CPF,
                MaritalStatus = studentDto.MaritalStatus,
                Nationality = studentDto.Nationality,
                BirthDate = studentDto.BirthDate,
                CourseId = studentDto.CourseId
            };

            _context.Students.Add(student);
            await _context.SaveChangesAsync();

            studentDto.Id = student.Id;
            
            var course = await _context.Courses.FindAsync(student.CourseId);
            studentDto.CourseName = course?.Name ?? string.Empty;

            return CreatedAtAction(nameof(GetStudent), new { id = student.Id }, studentDto);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutStudent(int id, StudentDto studentDto)
        {
            if (id != studentDto.Id)
            {
                return BadRequest();
            }

            var student = await _context.Students.FindAsync(id);
            if (student == null)
            {
                return NotFound();
            }

            student.Name = studentDto.Name;
            student.CPF = studentDto.CPF;
            student.MaritalStatus = studentDto.MaritalStatus;
            student.Nationality = studentDto.Nationality;
            student.BirthDate = studentDto.BirthDate;
            student.CourseId = studentDto.CourseId;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!StudentExists(id))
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
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var student = await _context.Students.FindAsync(id);
            if (student == null)
            {
                return NotFound();
            }

            _context.Students.Remove(student);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool StudentExists(int id)
        {
            return _context.Students.Any(e => e.Id == id);
        }
    }
}
