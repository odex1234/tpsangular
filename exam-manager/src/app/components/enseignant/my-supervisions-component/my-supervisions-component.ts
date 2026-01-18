import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExamService } from '../../../services/exam-service/exam-service';
import { RoomService } from '../../../services/room-service/room-service';
import { InvigilatorService } from '../../../services/invigilator-service/invigilator-service';
import { Supervision } from '../../../models/supervision.model';
import { Exam } from '../../../models/exam.model';
import { Room } from '../../../models/room.model';
import { Invigilator } from '../../../models/invigilator.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-my-supervisions-component',
  imports: [RouterLink, CommonModule],
  templateUrl: './my-supervisions-component.html',
  styleUrl: './my-supervisions-component.css',
})
export class MySupervisionsComponent implements OnInit {
  private examService = inject(ExamService);
  private roomService = inject(RoomService);
  private invigilatorService = inject(InvigilatorService);
  
  supervisions: Supervision[] = [];
  loading = true;

  ngOnInit(): void {
    this.loadSupervisions();
  }

  loadSupervisions(): void {
    // Load all data in parallel
    forkJoin({
      exams: this.examService.getExams(),
      rooms: this.roomService.getRooms(),
      invigilators: this.invigilatorService.getInvigilators()
    }).subscribe(({ exams, rooms, invigilators }) => {
      // Simulate assigned supervisions for the current teacher
      // In a real app, this would come from a supervision service
      this.supervisions = this.createMockSupervisions(exams, rooms, invigilators);
      this.loading = false;
    });
  }

  private createMockSupervisions(exams: Exam[], rooms: Room[], invigilators: Invigilator[]): Supervision[] {
    const supervisions: Supervision[] = [];
    
    // Create supervisions for first 3 exams
    for (let i = 0; i < Math.min(3, exams.length); i++) {
      const room = rooms[i % rooms.length];
      const assignedInvigilators = [
        invigilators[i % invigilators.length],
        invigilators[(i + 1) % invigilators.length]
      ];
      
      supervisions.push({
        id: i + 1,
        exam: exams[i],
        room: room,
        invigilators: assignedInvigilators,
        status: i === 0 ? 'in-progress' : 'scheduled'
      });
    }
    
    return supervisions;
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'scheduled': return 'status-scheduled';
      case 'in-progress': return 'status-progress';
      case 'completed': return 'status-completed';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'scheduled': return 'Scheduled';
      case 'in-progress': return 'In Progress';
      case 'completed': return 'Completed';
      default: return status;
    }
  }
}
