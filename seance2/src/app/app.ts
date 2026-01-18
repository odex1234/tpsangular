import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentManagerComponent} from './student-manager-component/student-manager-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StudentManagerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('seance2');
}
