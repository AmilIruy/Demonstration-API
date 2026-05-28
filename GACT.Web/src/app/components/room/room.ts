import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Room, RoomLocation } from '../../models/app.models';
import { RoomService } from '../../services/room';

@Component({
  selector: 'app-room',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="cabecario">
      <h2>Cadastro de Salas</h2>
    </div>
    <div class="content-card">
      <form (submit)="saveRoom()">
        <div class="form-group">
          <label>Número da Sala</label>
          <input type="text" class="form-control" [(ngModel)]="room.number" name="number" required>
        </div>
        <div class="form-group">
          <label>Localidade</label>
          <select class="form-control" [(ngModel)]="room.location" name="location" required>
            <option [value]="0">CTAS 1</option>
            <option [value]="1">CTAS 2</option>
            <option [value]="2">CT</option>
          </select>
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
            <th>Número</th>
            <th>Localidade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (r of rooms; track r.id) {
            <tr>
              <td>{{ r.number }}</td>
              <td>{{ r.locationName }}</td>
              <td>
                <button class="btn btn-primary" (click)="editRoom(r)">Editar</button>
                <button class="btn btn-danger" (click)="deleteRoom(r.id)" style="margin-left: 5px;">Excluir</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class RoomComponent implements OnInit {
  rooms: Room[] = [];
  room: Room = { id: 0, number: '', location: 0 };
  isEdit = false;

  constructor(private roomService: RoomService) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe(data => this.rooms = data);
  }

  saveRoom(): void {
    // Ensure location is a number (Angular might treat it as string if not careful)
    this.room.location = Number(this.room.location);
    
    if (this.isEdit) {
      this.roomService.updateRoom(this.room.id, this.room).subscribe(() => {
        this.loadRooms();
        this.resetForm();
      });
    } else {
      this.roomService.createRoom(this.room).subscribe(() => {
        this.loadRooms();
        this.resetForm();
      });
    }
  }

  editRoom(r: Room): void {
    this.room = { ...r };
    this.isEdit = true;
  }

  deleteRoom(id: number): void {
    if (confirm('Deseja realmente excluir esta sala?')) {
      this.roomService.deleteRoom(id).subscribe(() => this.loadRooms());
    }
  }

  resetForm(): void {
    this.room = { id: 0, number: '', location: 0 };
    this.isEdit = false;
  }
}
