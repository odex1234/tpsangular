import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Station } from '../models/station.model';

@Injectable({
  providedIn: 'root'
})
export class RadioService {
  private apiUrl = 'https://de1.api.radio-browser.info/json';
  
  private currentStationSubject = new BehaviorSubject<Station | null>(null);
  private isPlayingSubject = new BehaviorSubject<boolean>(false);
  private volumeSubject = new BehaviorSubject<number>(0.5);
  
  currentStation$ = this.currentStationSubject.asObservable();
  isPlaying$ = this.isPlayingSubject.asObservable();
  volume$ = this.volumeSubject.asObservable();
  
  private audioElement: HTMLAudioElement;

  constructor(private http: HttpClient) {
    this.audioElement = new Audio();
    this.audioElement.volume = 0.5;
  }

  getTopStations(limit: number = 20): Observable<Station[]> {
    return this.http.get<Station[]>(`${this.apiUrl}/stations/topvote/${limit}`).pipe(
      catchError(error => {
        console.error('Error fetching stations:', error);
        return [];
      })
    );
  }

  searchStations(query: string): Observable<Station[]> {
    return this.http.post<Station[]>(`${this.apiUrl}/stations/search`, {
      name: query,
      limit: 50
    }).pipe(
      catchError(error => {
        console.error('Error searching stations:', error);
        return [];
      })
    );
  }

  getStationsByTag(tag: string): Observable<Station[]> {
    return this.http.get<Station[]>(`${this.apiUrl}/stations/bytag/${tag}`).pipe(
      map(stations => stations.slice(0, 20)),
      catchError(error => {
        console.error('Error fetching stations by tag:', error);
        return [];
      })
    );
  }

  playStation(station: Station): void {
    this.audioElement.src = station.url_resolved || station.url;
    this.audioElement.play()
      .then(() => {
        this.currentStationSubject.next(station);
        this.isPlayingSubject.next(true);
      })
      .catch(error => {
        console.error('Error playing station:', error);
        this.isPlayingSubject.next(false);
      });
  }

  pause(): void {
    this.audioElement.pause();
    this.isPlayingSubject.next(false);
  }

  resume(): void {
    this.audioElement.play()
      .then(() => this.isPlayingSubject.next(true))
      .catch(error => console.error('Error resuming:', error));
  }

  setVolume(volume: number): void {
    this.audioElement.volume = Math.max(0, Math.min(1, volume));
    this.volumeSubject.next(this.audioElement.volume);
  }

  getCurrentVolume(): number {
    return this.audioElement.volume;
  }
}

