import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExamService } from '../../../services/exam-service/exam-service';
import { InvigilatorService } from '../../../services/invigilator-service/invigilator-service';

@Component({
  selector: 'app-teacher-dashboard-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './teacher-dashboard-component.html',
  styleUrl: './teacher-dashboard-component.css',
})
export class TeacherDashboardComponent implements OnInit {
  private examService = inject(ExamService);
  private invigilatorService = inject(InvigilatorService);
  
  totalExams = 0;
  mySupervisions = 0;
  upcomingExams = 0;

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.examService.getExams().subscribe(exams => {
      this.totalExams = exams.length;
      // Simulate: 30% of exams assigned to current teacher
      this.mySupervisions = Math.ceil(exams.length * 0.3);
      // Simulate upcoming exams
      this.upcomingExams = Math.ceil(exams.length * 0.5);
    });
  }
}
