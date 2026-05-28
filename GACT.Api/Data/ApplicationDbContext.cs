using Microsoft.EntityFrameworkCore;
using GACT.Api.Models;

namespace GACT.Api.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<Course> Courses { get; set; }
        public DbSet<Room> Rooms { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Scheduling> Schedulings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Student>()
                .HasOne(s => s.Course)
                .WithMany(c => c.Students)
                .HasForeignKey(s => s.CourseId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Scheduling>()
                .HasOne(s => s.Room)
                .WithMany()
                .HasForeignKey(s => s.RoomId)
                .OnDelete(DeleteBehavior.Cascade);

            // Seed Data
            modelBuilder.Entity<Course>().HasData(
                new Course { Id = 1, Name = "Operação de Reatores", Description = "Treinamento especializado para operadores", Year = 2026 },
                new Course { Id = 2, Name = "Segurança Nuclear", Description = "Protocolos e normas internacionais", Year = 2026 }
            );

            modelBuilder.Entity<Room>().HasData(
                new Room { Id = 1, Number = "101", Location = Enums.RoomLocation.CTAS1 },
                new Room { Id = 2, Number = "202", Location = Enums.RoomLocation.CTAS2 },
                new Room { Id = 3, Number = "303", Location = Enums.RoomLocation.CT }
            );
        }
    }
}
