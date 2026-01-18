import { Component, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { EventEmitter } from '@angular/core';


@Component({
  selector: 'app-student-card-component',
  standalone: true,
  imports: [],
  templateUrl: './student-card-component.html',
  styleUrl: './student-card-component.css'
})
export class StudentCardComponent {
  @Input() student: any | null = null; // Reçoit l'objet étudiant du parent
  @Input() isSelected: boolean = false;

  @Output() selected = new EventEmitter<any>();
  @Output() deleted = new EventEmitter();

  selectStudent(): void {
    console.log('👆 StudentCardComponent: Émission de l\'événement "selected" pour:', this.student.name);
    this.selected.emit(this.student);
  }

  deleteStudent(event: Event): void {
    event.stopPropagation(); // Empêche l'événement de clic sur la carte de se propager
    console.log('💥 StudentCardComponent: Émission de l\'événement "deleted" pour l\'ID:', this.student.id);
    this.deleted.emit(this.student.id); // Envoie seulement l'ID au parent
  }
}
