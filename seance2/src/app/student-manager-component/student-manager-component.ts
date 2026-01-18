import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentCardComponent } from '../student-card-component/student-card-component';
import { StudentService } from '../services/student';
import { Student } from '../services/student';

@Component({
  selector: 'app-student-manager-component',
  imports: [FormsModule, StudentCardComponent],
  templateUrl: './student-manager-component.html',
  styleUrl: './student-manager-component.css'
})
export class StudentManagerComponent implements OnInit, OnDestroy {
  students: Student[] = [];
  newStudent = { name: '', email: '', promo: '3A' };
  selectedStudent: Student | null = null;
  selectedStudentId: number | null = null;

  
  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    console.log('🚀 StudentManagerComponent initialized');
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.students = this.studentService.getAll();
    console.log(`✅ ${this.students.length} étudiants chargés.`);
  }

  addStudent(): void {
    if (!this.newStudent.name || !this.newStudent.email) {
      console.log('❌ Nom et email sont requis.');
      return;
    }

    this.studentService.add(this.newStudent);
    this.students = this.studentService.getAll();
    console.log('➕ Étudiant ajouté:', this.newStudent);

    this.newStudent = { name: '', email: '', promo: '3A' };
  }

  onStudentSelected(student: Student): void {
    console.log('👂 Student sélectionné:', student.name);
    this.selectedStudent = student;
    this.selectedStudentId = student.id;
  }

  onStudentDeleted(id: number): void {
    console.log('👂 Suppression demandée pour l\'ID:', id);
    this.studentService.delete(id);
    this.students = this.studentService.getAll();

    if (this.selectedStudent?.id === id) {
      this.selectedStudent = null;
      this.selectedStudentId = null;
    }
  }

  ngOnDestroy(): void {
    console.log('💾 StudentManagerComponent détruit');
  }
}
