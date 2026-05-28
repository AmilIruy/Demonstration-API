import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student, Course } from '../../models/app.models';
import { StudentService } from '../../services/student';
import { CourseService } from '../../services/course';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="cabecario">
      <h2>Cadastro de Alunos</h2>
    </div>
    <div class="content-card">
      <form (submit)="saveStudent()">
        <div class="flex">
          <div class="form-group" style="flex: 2;">
            <label>Nome Completo</label>
            <input type="text" class="form-control" [(ngModel)]="student.name" name="name" required>
          </div>
          <div class="form-group" style="flex: 1;">
            <label>CPF</label>
            <input type="text" class="form-control" [(ngModel)]="student.cpf" name="cpf" required placeholder="000.000.000-00">
          </div>
        </div>

        <div class="flex">
          <div class="form-group" style="flex: 1;">
            <label>Estado Civil</label>
            <select class="form-control" [(ngModel)]="student.maritalStatus" name="maritalStatus">
              <option value="Solteiro(a)">Solteiro(a)</option>
              <option value="Casado(a)">Casado(a)</option>
              <option value="Divorciado(a)">Divorciado(a)</option>
              <option value="Viúvo(a)">Viúvo(a)</option>
            </select>
          </div>
          <div class="form-group" style="flex: 1;">
            <label>Nacionalidade</label>
            <input type="text" class="form-control" [(ngModel)]="student.nationality" name="nationality">
          </div>
        </div>

        <div class="flex">
          <div class="form-group" style="flex: 1;">
            <label>Data de Nascimento</label>
            <div class="flex">
              <input type="date" class="form-control" [(ngModel)]="student.birthDate" name="birthDate" required (change)="calculateAge()">
              <span class="badge" style="background: #0c81c4; color: white; padding: 10px; border-radius: 4px;">{{ age }} anos</span>
            </div>
          </div>
          <div class="form-group" style="flex: 1;">
            <label>Curso</label>
            <select class="form-control" [(ngModel)]="student.courseId" name="courseId" required>
              <option [value]="0" disabled>Selecione um curso</option>
              @for (c of courses; track c.id) {
                <option [value]="c.id">{{ c.name }}</option>
              }
            </select>
          </div>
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
            <th>Nome</th>
            <th>CPF</th>
            <th>Curso</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (s of students; track s.id) {
            <tr>
              <td>{{ s.name }}</td>
              <td>{{ s.cpf }}</td>
              <td>{{ s.courseName }}</td>
              <td>
                <button class="btn btn-primary" (click)="editStudent(s)">Editar</button>
                <button class="btn btn-danger" (click)="deleteStudent(s.id)" style="margin-left: 5px;">Excluir</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class StudentComponent implements OnInit {
  students: Student[] = [];
  courses: Course[] = [];
  student: Student = this.getEmptyStudent();
  age: number = 0;
  isEdit = false;

  constructor(
    private studentService: StudentService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.loadStudents();
    this.loadCourses();
  }

  getEmptyStudent(): Student {
    return {
      id: 0,
      name: '',
      cpf: '',
      maritalStatus: 'Solteiro(a)',
      nationality: 'Brasileiro(a)',
      birthDate: '',
      courseId: 0
    };
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe(data => this.students = data);
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  calculateAge(): void {
    if (this.student.birthDate) {
      const birth = new Date(this.student.birthDate);
      const now = new Date();
      let age = now.getFullYear() - birth.getFullYear();
      const m = now.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
        age--;
      }
      this.age = age;
    } else {
      this.age = 0;
    }
  }

  saveStudent(): void {
    this.student.courseId = Number(this.student.courseId);
    if (this.isEdit) {
      this.studentService.updateStudent(this.student.id, this.student).subscribe(() => {
        this.loadStudents();
        this.resetForm();
      });
    } else {
      this.studentService.createStudent(this.student).subscribe(() => {
        this.loadStudents();
        this.resetForm();
      });
    }
  }

  editStudent(s: Student): void {
    // Format date for input type="date"
    const date = new Date(s.birthDate);
    const formattedDate = date.toISOString().split('T')[0];
    this.student = { ...s, birthDate: formattedDate };
    this.calculateAge();
    this.isEdit = true;
  }

  deleteStudent(id: number): void {
    if (confirm('Deseja realmente excluir este aluno?')) {
      this.studentService.deleteStudent(id).subscribe(() => this.loadStudents());
    }
  }

  resetForm(): void {
    this.student = this.getEmptyStudent();
    this.age = 0;
    this.isEdit = false;
  }
}
