namespace GACT.Api.DTOs
{
    public class CourseDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int Year { get; set; }
    }

    public class RoomDto
    {
        public int Id { get; set; }
        public string Number { get; set; } = string.Empty;
        public int Location { get; set; }
        public string LocationName { get; set; } = string.Empty;
    }

    public class StudentDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string CPF { get; set; } = string.Empty;
        public string MaritalStatus { get; set; } = string.Empty;
        public string Nationality { get; set; } = string.Empty;
        public DateTime BirthDate { get; set; }
        public int CourseId { get; set; }
        public string CourseName { get; set; } = string.Empty;
    }

    public class SchedulingDto
    {
        public int Id { get; set; }
        public int RoomId { get; set; }
        public string RoomNumber { get; set; } = string.Empty;
        public string RoomLocation { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public int Period { get; set; }
        public string PeriodName { get; set; } = string.Empty;
    }
}
