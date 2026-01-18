import { Component, inject, OnInit } from '@angular/core';
import { Exam } from '../../../models/exam.model';
import { ExamComponent } from "./exam-component/exam-component";
import { RouterLink } from "@angular/router";
import { ExamService } from '../../../services/exam-service/exam-service';

@Component({
  selector: 'app-manage-exams-component',
  imports: [ExamComponent, RouterLink],
  templateUrl: './manage-exams-component.html',
  styleUrl: './manage-exams-component.css',
})
export class ManageExamsComponent implements OnInit {
  exams: Exam[] = [];
  examService = inject(ExamService);

  ngOnInit(): void {
    this.examService.getExams().subscribe(exams => {
      this.exams = exams;
    });
  }

  onDeleteExam(id: number) {
    this.examService.deleteExam(id).subscribe(exams => {
      this.exams = exams;
    });
  }
}
