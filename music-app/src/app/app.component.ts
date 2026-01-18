import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Station } from './models/station.model';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <header>
        <h1>🎵 Angular Radio Player</h1>
        <p>Stream thousands of radio stations worldwide</p>
      </header>

      <main>
        <app-station-list 
          (stationSelected)="onStationSelected($event)"
        ></app-station-list>
      </main>

      <app-player 
        [station]="selectedStation"
      ></app-player>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: #f5f5f5;
      padding-bottom: 150px;
    }

    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px 20px;
      text-align: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    header h1 {
      margin: 0 0 10px 0;
      font-size: 32px;
    }

    header p {
      margin: 0;
      opacity: 0.9;
    }

    main {
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class AppComponent implements OnInit, AfterViewInit {
  selectedStation: Station | null = null;

  ngOnInit(): void {
    console.log('AppComponent initialized');
  }

  ngAfterViewInit(): void {
    console.log('AppComponent view initialized');
  }

  onStationSelected(station: Station): void {
    console.log('Station selected in parent:', station.name);
    this.selectedStation = station;
  }
}