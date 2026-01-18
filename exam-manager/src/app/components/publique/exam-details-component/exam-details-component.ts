import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExamService } from '../../../services/exam-service/exam-service';
import { Exam } from '../../../models/exam.model';

@Component({
  selector: 'app-exam-details-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './exam-details-component.html',
  styleUrl: './exam-details-component.css',
})
export class ExamDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private examService = inject(ExamService);
  
  exam?: Exam;
  loading = true;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    
    if (isNaN(id)) {
      this.router.navigate(['/exams']);
      return;
    }

    this.examService.getExam(id).subscribe(exam => {
      this.exam = exam;
      this.loading = false;
      
      if (!exam) {
        this.router.navigate(['/exams']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/exams']);
  }
}
