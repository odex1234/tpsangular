import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { InvigilatorService } from '../../../services/invigilator-service/invigilator-service';
import { Invigilator } from '../../../models/invigilator.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExamService } from '../../../services/exam-service/exam-service';
import { Exam } from '../../../models/exam.model';

@Component({
  selector: 'app-assign-invigilators-component',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './assign-invigilators-component.html',
  styleUrl: './assign-invigilators-component.css',
})
export class AssignInvigilatorsComponent implements OnInit {
  private invigilatorService = inject(InvigilatorService);
  private examService = inject(ExamService);
  private fb = inject(FormBuilder);
  
  invigilators: Invigilator[] = [];
  exams: Exam[] = [];
  showAddForm = false;
  invigilatorForm!: FormGroup;
  submitted = false;

  ngOnInit(): void {
    this.loadInvigilators();
    this.loadExams();
    this.initForm();
  }

  initForm(): void {
    this.invigilatorForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[+]?[0-9-\s()]+$/)]],
      department: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  loadInvigilators(): void {
    this.invigilatorService.getInvigilators().subscribe(invigilators => {
      this.invigilators = invigilators;
    });
  }

  loadExams(): void {
    this.examService.getExams().subscribe(exams => {
      this.exams = exams;
    });
  }

  get f() {
    return this.invigilatorForm.controls;
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.invigilatorForm.reset();
      this.submitted = false;
    }
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.invigilatorForm.invalid) {
      return;
    }

    const newInvigilator: Invigilator = {
      id: Date.now(),
      ...this.invigilatorForm.value
    };

    this.invigilatorService.addInvigilator(newInvigilator).subscribe(invigilators => {
      this.invigilators = invigilators;
      this.toggleAddForm();
    });
  }

  deleteInvigilator(id: number, name: string): void {
    if (confirm(`Are you sure you want to remove ${name} from invigilators?`)) {
      this.invigilatorService.deleteInvigilator(id).subscribe(invigilators => {
        this.invigilators = invigilators;
      });
    }
  }

  toggleInvigilatorForExam(examId: number, invigilatorId: number): void {
    this.examService.toggleInvigilatorForExam(examId, invigilatorId).subscribe(exams => {
      this.exams = exams;
    });
  }

  isInvigilatorAssigned(exam: Exam, invigilatorId: number): boolean {
    return exam.invigilatorIds?.includes(invigilatorId) || false;
  }

  getAssignedInvigilators(exam: Exam): Invigilator[] {
    if (!exam.invigilatorIds) return [];
    return this.invigilators.filter(inv => exam.invigilatorIds!.includes(inv.id));
  }
}
