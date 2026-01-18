import { Component, Input, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { RadioService } from '../../services/radio.service';
import { Station } from '../../models/station.model';

@Component({
  selector: 'app-player',
  template: `
    <div class="player-container" *ngIf="currentStation">
      <div class="player-content">
        <div class="station-display">
          <img 
            [src]="currentStation.favicon || 'https://via.placeholder.com/80'" 
            [alt]="currentStation.name"
            class="current-station-logo"
          />
          <div class="station-details">
            <h3>{{ currentStation.name }}</h3>
            <p>{{ currentStation.country }} • {{ currentStation.language }}</p>
          </div>
        </div>

        <div class="player-controls">
          <button 
            (click)="togglePlayPause()" 
            class="play-button"
          >
            {{ isPlaying ? '⏸️ Pause' : '▶️ Play' }}
          </button>
        </div>

        <div class="volume-control">
          <span>🔊</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            [value]="volume * 100"
            (input)="onVolumeChange($event)"
            class="volume-slider"
          />
          <span>{{ (volume * 100).toFixed(0) }}%</span>
        </div>
      </div>
    </div>

    <div class="player-container empty" *ngIf="!currentStation">
      <p>Select a station to start playing</p>
    </div>
  `,
  styles: [`
    .player-container {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      box-shadow: 0 -4px 20px rgba(0,0,0,0.2);
    }

    .player-container.empty {
      background: #333;
      text-align: center;
      padding: 15px;
    }

    .player-container.empty p {
      margin: 0;
      opacity: 0.7;
    }

    .player-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 30px;
    }

    .station-display {
      display: flex;
      align-items: center;
      gap: 15px;
      flex: 1;
    }

    .current-station-logo {
      width: 80px;
      height: 80px;
      border-radius: 10px;
      object-fit: cover;
      box-shadow: 0 4px 8px rgba(0,0,0,0.3);
    }

    .station-details h3 {
      margin: 0 0 5px 0;
      font-size: 20px;
    }

    .station-details p {
      margin: 0;
      opacity: 0.8;
      font-size: 14px;
    }

    .player-controls {
      display: flex;
      gap: 10px;
    }

    .play-button {
      padding: 12px 30px;
      font-size: 16px;
      background: white;
      color: #667eea;
      border: none;
      border-radius: 25px;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.3s;
    }

    .play-button:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 12px rgba(255,255,255,0.3);
    }

    .volume-control {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 200px;
    }

    .volume-slider {
      flex: 1;
      cursor: pointer;
    }
  `]
})
export class PlayerComponent implements OnInit, OnDestroy, OnChanges {
  @Input() station: Station | null = null;
  
  currentStation: Station | null = null;
  isPlaying: boolean = false;
  volume: number = 0.5;
  
  private destroy$ = new Subject<void>();

  constructor(private radioService: RadioService) {}

  ngOnInit(): void {
    console.log('PlayerComponent initialized');
    
    this.radioService.currentStation$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(station => {
      this.currentStation = station;
    });

    this.radioService.isPlaying$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(playing => {
      this.isPlaying = playing;
    });

    this.radioService.volume$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(vol => {
      this.volume = vol;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['station'] && changes['station'].currentValue) {
      console.log('Station input changed:', changes['station'].currentValue.name);
      this.radioService.playStation(changes['station'].currentValue);
    }
  }

  ngOnDestroy(): void {
    console.log('PlayerComponent destroyed');
    this.destroy$.next();
    this.destroy$.complete();
  }

  togglePlayPause(): void {
    if (this.isPlaying) {
      this.radioService.pause();
    } else {
      this.radioService.resume();
    }
  }

  onVolumeChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.radioService.setVolume(Number(value) / 100);
  }
}
