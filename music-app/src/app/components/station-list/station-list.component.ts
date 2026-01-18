// ============================================
// FILE: src/app/components/station-list/station-list.component.ts
// ============================================
import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { RadioService } from '../../services/radio.service';
import { Station } from '../../models/station.model';

@Component({
  selector: 'app-station-list',
  template: `
    <div class="station-list-container">
      <h2>Radio Stations</h2>
      
      <div class="controls">
        <input 
          type="text" 
          placeholder="Search stations..." 
          [(ngModel)]="searchQuery"
          (input)="onSearchChange()"
          class="search-input"
        />
        
        <select (change)="onTagChange($event)" class="tag-select">
          <option value="">Top Stations</option>
          <option value="pop">Pop</option>
          <option value="rock">Rock</option>
          <option value="jazz">Jazz</option>
          <option value="classical">Classical</option>
          <option value="electronic">Electronic</option>
          <option value="hip hop">Hip Hop</option>
        </select>
      </div>

      <div class="stations-grid">
        <div 
          *ngFor="let station of stations" 
          class="station-card"
          (click)="onStationSelect(station)"
        >
          <img 
            [src]="station.favicon || 'https://via.placeholder.com/50'" 
            [alt]="station.name"
            class="station-logo"
          />
          <div class="station-info">
            <h3>{{ station.name }}</h3>
            <p>{{ station.country }} • {{ station.codec }} {{ station.bitrate }}kbps</p>
          </div>
        </div>
      </div>

      <div *ngIf="loading" class="loading">Loading stations...</div>
      <div *ngIf="!loading && stations.length === 0" class="no-results">
        No stations found
      </div>
    </div>
  `,
  styles: [`
    .station-list-container {
      padding: 20px;
    }

    h2 {
      margin-bottom: 20px;
      color: #333;
    }

    .controls {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .search-input, .tag-select {
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 14px;
    }

    .search-input {
      flex: 1;
    }

    .tag-select {
      min-width: 150px;
    }

    .stations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 15px;
    }

    .station-card {
      display: flex;
      align-items: center;
      padding: 15px;
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .station-card:hover {
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      transform: translateY(-2px);
    }

    .station-logo {
      width: 50px;
      height: 50px;
      border-radius: 5px;
      margin-right: 15px;
      object-fit: cover;
    }

    .station-info {
      flex: 1;
    }

    .station-info h3 {
      margin: 0 0 5px 0;
      font-size: 16px;
      color: #333;
    }

    .station-info p {
      margin: 0;
      font-size: 12px;
      color: #666;
    }

    .loading, .no-results {
      text-align: center;
      padding: 40px;
      color: #666;
    }
  `]
})
export class StationListComponent implements OnInit, OnDestroy {
  @Output() stationSelected = new EventEmitter<Station>();
  
  stations: Station[] = [];
  searchQuery: string = '';
  loading: boolean = false;
  
  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor(private radioService: RadioService) {}

  ngOnInit(): void {
    console.log('StationListComponent initialized');
    this.loadTopStations();
    
    // Setup debounced search
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.performSearch(query);
    });
  }

  ngOnDestroy(): void {
    console.log('StationListComponent destroyed');
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadTopStations(): void {
    this.loading = true;
    this.radioService.getTopStations().pipe(
      takeUntil(this.destroy$)
    ).subscribe(stations => {
      this.stations = stations;
      this.loading = false;
    });
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchQuery);
  }

  performSearch(query: string): void {
    if (!query.trim()) {
      this.loadTopStations();
      return;
    }
    
    this.loading = true;
    this.radioService.searchStations(query).pipe(
      takeUntil(this.destroy$)
    ).subscribe(stations => {
      this.stations = stations;
      this.loading = false;
    });
  }

  onTagChange(event: Event): void {
    const tag = (event.target as HTMLSelectElement).value;
    
    if (!tag) {
      this.loadTopStations();
      return;
    }
    
    this.loading = true;
    this.radioService.getStationsByTag(tag).pipe(
      takeUntil(this.destroy$)
    ).subscribe(stations => {
      this.stations = stations;
      this.loading = false;
    });
  }

  onStationSelect(station: Station): void {
    this.stationSelected.emit(station);
  }
}