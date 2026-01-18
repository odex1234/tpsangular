import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ExamService } from '../../../services/exam-service/exam-service';
import { Exam } from '../../../models/exam.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exam-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './exam-detail.html',
  styleUrl: './exam-detail.css',
})
export class ExamDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private examService = inject(ExamService);
  
  exam?: Exam;
  loading = true;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    if (isNaN(id)) {
      this.router.navigate(['/admin/exams']);
      return;
    }

    this.examService.getExam(id).subscribe(exam => {
      this.exam = exam;
      this.loading = false;
      
      if (!exam) {
        this.router.navigate(['/admin/exams']);
      }
    });
  }

  deleteExam(): void {
    if (!this.exam?.id) return;
    
    if (confirm(`Are you sure you want to delete "${this.exam.title}"?`)) {
      this.examService.deleteExam(this.exam.id).subscribe(() => {
        this.router.navigate(['/admin/exams']);
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/exams']);
  }
}
