import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Exam } from '../../models/exam.model';

@Injectable({
  providedIn: 'root',
})
export class ExamService {

  exams: Exam[] = [
     {
    id: 1,
    title: 'Midterm Exam',
    subject: 'Mathematics',
    date: '2025-03-15',
    startTime: '09:00',
    duration: 90
  },
  {
    id: 2,
    title: 'Final Exam',
    subject: 'Physics',
    date: '2025-06-10',
    startTime: '14:00',
    duration: 120
  },
  {
    id: 3,
    title: 'Quiz 1',
    subject: 'Computer Science',
    date: '2025-02-05',
    startTime: '10:30',
    duration: 30
  },
  {
    id: 4,
    title: 'Practical Exam',
    subject: 'Chemistry',
    date: '2025-04-20',
    startTime: '08:00',
    duration: 180
  }
  ];

  getExam(id: number): Observable<Exam | undefined> {
    return of(this.exams.find(e => e.id === id));
  }

  getExams(): Observable<Exam[]> {
    return of(this.exams);
  }

  deleteExam(id: number): Observable<Exam[]> {
    this.exams = this.exams.filter(e => e.id !== id);
    return of(this.exams);
  }

  addExam(exam: Exam) {
    this.exams.push(exam);
  }

  assignRoomToExam(examId: number, roomId: number): Observable<Exam[]> {
    const exam = this.exams.find(e => e.id === examId);
    if (exam) {
      exam.roomId = roomId || undefined;
    }
    return of(this.exams);
  }

  toggleInvigilatorForExam(examId: number, invigilatorId: number): Observable<Exam[]> {
    const exam = this.exams.find(e => e.id === examId);
    if (exam) {
      if (!exam.invigilatorIds) {
        exam.invigilatorIds = [];
      }
      
      const index = exam.invigilatorIds.indexOf(invigilatorId);
      if (index > -1) {
        exam.invigilatorIds.splice(index, 1);
      } else {
        exam.invigilatorIds.push(invigilatorId);
      }
    }
    return of(this.exams);
  }

}

