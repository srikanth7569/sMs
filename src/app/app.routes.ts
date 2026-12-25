import { Routes } from '@angular/router';
import { StudentList } from './components/student-list/student-list';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full'
  },
  {
    path: 'students',
    component: StudentList
  }
];