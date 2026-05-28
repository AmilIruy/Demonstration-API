import { Routes } from '@angular/router';
import { CourseComponent } from './components/course/course';
import { RoomComponent } from './components/room/room';
import { StudentComponent } from './components/student/student';
import { SchedulingComponent } from './components/scheduling/scheduling';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },
  { path: 'courses', component: CourseComponent },
  { path: 'rooms', component: RoomComponent },
  { path: 'students', component: StudentComponent },
  { path: 'scheduling', component: SchedulingComponent }
];
