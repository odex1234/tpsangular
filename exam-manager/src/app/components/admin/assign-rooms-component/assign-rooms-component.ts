import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RoomService } from '../../../services/room-service/room-service';
import { Room } from '../../../models/room.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExamService } from '../../../services/exam-service/exam-service';
import { Exam } from '../../../models/exam.model';

@Component({
  selector: 'app-assign-rooms-component',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './assign-rooms-component.html',
  styleUrl: './assign-rooms-component.css',
})
export class AssignRoomsComponent implements OnInit {
  private roomService = inject(RoomService);
  private examService = inject(ExamService);
  private fb = inject(FormBuilder);
  
  rooms: Room[] = [];
  exams: Exam[] = [];
  showAddForm = false;
  roomForm!: FormGroup;
  submitted = false;

  ngOnInit(): void {
    this.loadRooms();
    this.loadExams();
    this.initForm();
  }

  initForm(): void {
    this.roomForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      building: ['', [Validators.required, Validators.minLength(2)]],
      capacity: ['', [Validators.required, Validators.min(1), Validators.max(500)]],
      floor: ['', [Validators.required, Validators.min(0), Validators.max(20)]],
      hasProjector: [false]
    });
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe(rooms => {
      this.rooms = rooms;
    });
  }

  loadExams(): void {
    this.examService.getExams().subscribe(exams => {
      this.exams = exams;
    });
  }

  get f() {
    return this.roomForm.controls;
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.roomForm.reset({ hasProjector: false });
      this.submitted = false;
    }
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.roomForm.invalid) {
      return;
    }

    const newRoom: Room = {
      id: Date.now(),
      ...this.roomForm.value
    };

    this.roomService.addRoom(newRoom).subscribe(rooms => {
      this.rooms = rooms;
      this.toggleAddForm();
    });
  }

  deleteRoom(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      this.roomService.deleteRoom(id).subscribe(rooms => {
        this.rooms = rooms;
      });
    }
  }

  assignRoomToExam(examId: number, roomId: number): void {
    this.examService.assignRoomToExam(examId, roomId).subscribe(exams => {
      this.exams = exams;
    });
  }

  getAssignedRoom(exam: Exam): Room | undefined {
    return this.rooms.find(room => room.id === exam.roomId);
  }
}
