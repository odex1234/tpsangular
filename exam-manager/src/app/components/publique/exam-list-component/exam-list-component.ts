import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExamService } from '../../../services/exam-service/exam-service';
import { Exam } from '../../../models/exam.model';

@Component({
  selector: 'app-exam-list-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './exam-list-component.html',
  styleUrl: './exam-list-component.css',
})
export class ExamListComponent implements OnInit {
  private examService = inject(ExamService);
  
  exams: Exam[] = [];
  loading = true;

  ngOnInit(): void {
    this.loadExams();
  }

  loadExams(): void {
    this.examService.getExams().subscribe(exams => {
      this.exams = exams;
      this.loading = false;
    });
  }
}
