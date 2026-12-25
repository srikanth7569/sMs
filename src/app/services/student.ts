
import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];

  constructor() { }

  // Get all students
  getAllStudents(): Student[] {
    return this.students;
  }

  // Add a new student
  addStudent(student: Student): void {
    this.students.push(student);
  }

  // Update an existing student
  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  // Delete a student
  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }

  // Search students
  searchStudents(searchText: string): Student[] {
    const search = searchText.toLowerCase();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }
}
