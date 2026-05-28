import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../../models/app.models';
import { CourseService } from '../../services/course';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="cabecario">
      <h2>Cadastro de Cursos</h2>
    </div>
    <div class="content-card">
      <form (submit)="saveCourse()">
        <div class="form-group">
          <label>Nome do Curso</label>
          <input type="text" class="form-control" [(ngModel)]="course.name" name="name" required>
        </div>
        <div class="form-group">
          <label>Descrição</label>
          <textarea class="form-control" [(ngModel)]="course.description" name="description"></textarea>
        </div>
        <div class="form-group">
          <label>Ano</label>
          <input type="number" class="form-control" [(ngModel)]="course.year" name="year" required>
        </div>
        <button type="submit" class="btn btn-success">{{ isEdit ? 'Atualizar' : 'Cadastrar' }}</button>
        @if (isEdit) {
          <button type="button" class="btn btn-danger" (click)="resetForm()" style="margin-left: 10px;">Cancelar</button>
        }
      </form>

      <hr style="margin: 20px 0;">

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Ano</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (c of courses; track c.id) {
            <tr>
              <td>{{ c.id }}</td>
              <td>{{ c.name }}</td>
              <td>{{ c.year }}</td>
              <td>
                <button class="btn btn-primary" (click)="editCourse(c)">Editar</button>
                <button class="btn btn-danger" (click)="deleteCourse(c.id)" style="margin-left: 5px;">Excluir</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class CourseComponent implements OnInit {
  courses: Course[] = [];
  course: Course = { id: 0, name: '', description: '', year: new Date().getFullYear() };
  isEdit = false;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  saveCourse(): void {
    if (this.isEdit) {
      this.courseService.updateCourse(this.course.id, this.course).subscribe(() => {
        this.loadCourses();
        this.resetForm();
      });
    } else {
      this.courseService.createCourse(this.course).subscribe(() => {
        this.loadCourses();
        this.resetForm();
      });
    }
  }

  editCourse(c: Course): void {
    this.course = { ...c };
    this.isEdit = true;
  }

  deleteCourse(id: number): void {
    if (confirm('Deseja realmente excluir este curso?')) {
      this.courseService.deleteCourse(id).subscribe(() => this.loadCourses());
    }
  }

  resetForm(): void {
    this.course = { id: 0, name: '', description: '', year: new Date().getFullYear() };
    this.isEdit = false;
  }
}
