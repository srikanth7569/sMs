
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { StudentForm } from '../student-form/student-form';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [StudentForm, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];
  searchText: string = '';

  @ViewChild(StudentForm) studentForm!: StudentForm;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getAllStudents();
  }

  searchStudents(): void {
    if (this.searchText.trim() === '') {
      this.loadStudents();
    } else {
      this.students = this.studentService.searchStudents(this.searchText);
    }
  }

  get totalStudents(): number {
    return this.studentService.getAllStudents().length;
  }

  get totalCourses(): number {
    return new Set(
      this.studentService.getAllStudents().map(student => student.course)
    ).size;
  }

  get averageAge(): number {
    const students = this.studentService.getAllStudents();

    if (students.length === 0) {
      return 0;
    }

    const totalAge = students.reduce(
      (sum, student) => sum + student.age, 0
    );

    return Math.round(totalAge / students.length);
  }

  editStudent(student: Student): void {
    this.studentForm.editStudent(student);
  }

  deleteStudent(id: number): void {
    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);
      this.searchStudents();
    }
  }

  courseClass(course: string): string {
    return course.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  initials(fullName: string): string {
    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0).toUpperCase())
      .join('');
  }
}
