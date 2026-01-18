import { Component, input, output} from '@angular/core';
import { Exam } from '../../../../models/exam.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exam-component',
  imports: [RouterLink],
  templateUrl: './exam-component.html',
  styleUrl: './exam-component.css',
})
export class ExamComponent {
  exam = input<Exam>();
  delete = output<number>();

  deleteExam(id: number | undefined) {
    if (id !== undefined) {
      this.delete.emit(id);
    }
  }
}
