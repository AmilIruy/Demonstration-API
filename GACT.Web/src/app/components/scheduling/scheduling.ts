import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Scheduling, Room, SchedulingPeriod } from '../../models/app.models';
import { SchedulingService } from '../../services/scheduling';
import { RoomService } from '../../services/room';

@Component({
  selector: 'app-scheduling',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="cabecario">
      <h2>Agendamento de Salas</h2>
    </div>
    <div class="content-card">
      <form (submit)="saveScheduling()">
        <div class="flex">
          <div class="form-group" style="flex: 1;">
            <label>Sala (Localidade ao lado)</label>
            <select class="form-control" [(ngModel)]="scheduling.roomId" name="roomId" required>
              <option [value]="0" disabled>Selecione uma sala</option>
              @for (r of rooms; track r.id) {
                <option [value]="r.id">{{ r.number }} ({{ r.locationName }})</option>
              }
            </select>
          </div>
          <div class="form-group" style="flex: 1;">
            <label>Data</label>
            <input type="date" class="form-control" [(ngModel)]="scheduling.date" name="date" required>
          </div>
          <div class="form-group" style="flex: 1;">
            <label>Período</label>
            <select class="form-control" [(ngModel)]="scheduling.period" name="period" required>
              <option [value]="0">Manhã</option>
              <option [value]="1">Tarde</option>
            </select>
          </div>
        </div>

        <button type="submit" class="btn btn-success">{{ isEdit ? 'Atualizar' : 'Agendar' }}</button>
        @if (isEdit) {
          <button type="button" class="btn btn-danger" (click)="resetForm()" style="margin-left: 10px;">Cancelar</button>
        }
      </form>

      <hr style="margin: 20px 0;">

      <table>
        <thead>
          <tr>
            <th>Sala</th>
            <th>Localidade</th>
            <th>Data</th>
            <th>Período</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (s of schedulings; track s.id) {
            <tr>
              <td>{{ s.roomNumber }}</td>
              <td>{{ s.roomLocation }}</td>
              <td>{{ s.date | date:'dd/MM/yyyy' }}</td>
              <td>{{ s.periodName }}</td>
              <td>
                <button class="btn btn-primary" (click)="editScheduling(s)">Editar</button>
                <button class="btn btn-danger" (click)="deleteScheduling(s.id)" style="margin-left: 5px;">Excluir</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class SchedulingComponent implements OnInit {
  schedulings: Scheduling[] = [];
  rooms: Room[] = [];
  scheduling: Scheduling = this.getEmptyScheduling();
  isEdit = false;

  constructor(
    private schedulingService: SchedulingService,
    private roomService: RoomService
  ) {}

  ngOnInit(): void {
    this.loadSchedulings();
    this.loadRooms();
  }

  getEmptyScheduling(): Scheduling {
    return {
      id: 0,
      roomId: 0,
      date: new Date().toISOString().split('T')[0],
      period: 0
    };
  }

  loadSchedulings(): void {
    this.schedulingService.getSchedulings().subscribe(data => this.schedulings = data);
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe(data => this.rooms = data);
  }

  saveScheduling(): void {
    this.scheduling.roomId = Number(this.scheduling.roomId);
    this.scheduling.period = Number(this.scheduling.period);
    
    if (this.isEdit) {
      this.schedulingService.updateScheduling(this.scheduling.id, this.scheduling).subscribe(() => {
        this.loadSchedulings();
        this.resetForm();
      });
    } else {
      this.schedulingService.createScheduling(this.scheduling).subscribe(() => {
        this.loadSchedulings();
        this.resetForm();
      });
    }
  }

  editScheduling(s: Scheduling): void {
    const date = new Date(s.date);
    const formattedDate = date.toISOString().split('T')[0];
    this.scheduling = { ...s, date: formattedDate };
    this.isEdit = true;
  }

  deleteScheduling(id: number): void {
    if (confirm('Deseja realmente excluir este agendamento?')) {
      this.schedulingService.deleteScheduling(id).subscribe(() => this.loadSchedulings());
    }
  }

  resetForm(): void {
    this.scheduling = this.getEmptyScheduling();
    this.isEdit = false;
  }
}
