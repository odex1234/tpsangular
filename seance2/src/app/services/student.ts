import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  email: string;
  promo: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  
  private students: Student[] = [
    { id: 1, name: 'Ahmed Bennani', promo: '3A', email: 'ahmed@edu.ma' },
    { id: 2, name: 'Zakaria Kaoukab', promo: '3A', email: 'fatima@edu.ma' },
    { id: 3, name: 'Youssef Idrissi', promo: '3A', email: 'youssef@edu.ma' }
  ];

  getAll(): Student[] {
    return this.students;
  }

  add(student: Omit<Student, 'id'>): void {
    const newStudent: Student = { ...student, id: Date.now() };
    this.students.push(newStudent);
  }

  delete(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }

  getById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }
}
