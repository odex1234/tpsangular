import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ExamService } from '../../../services/exam-service/exam-service';
import { Exam } from '../../../models/exam.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-exam-component',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './add-exam-component.html',
  styleUrl: './add-exam-component.css',
})
export class AddExamComponent implements OnInit {
  private fb = inject(FormBuilder);
  private examService = inject(ExamService);
  private router = inject(Router);
  
  examForm!: FormGroup;
  submitted = false;

  ngOnInit(): void {
    this.examForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      subject: ['', [Validators.required, Validators.minLength(2)]],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      duration: ['', [Validators.required, Validators.min(1)]]
    });
  }

  get f() {
    return this.examForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.examForm.invalid) {
      return;
    }

    const newExam: Exam = {
      id: Date.now(), // Generate a simple ID
      ...this.examForm.value
    };

    this.examService.addExam(newExam);
    this.router.navigate(['/admin/exams']);
  }

  onCancel(): void {
    this.router.navigate(['/admin/exams']);
  }
}
