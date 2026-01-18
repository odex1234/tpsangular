import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Room } from '../../models/room.model';

@Injectable({
  providedIn: 'root',
})
export class RoomService {
  
  rooms: Room[] = [
    {
      id: 1,
      name: 'Room A101',
      building: 'Main Building',
      capacity: 50,
      floor: 1,
      hasProjector: true
    },
    {
      id: 2,
      name: 'Room B205',
      building: 'Science Block',
      capacity: 30,
      floor: 2,
      hasProjector: true
    },
    {
      id: 3,
      name: 'Lab C104',
      building: 'Computer Center',
      capacity: 40,
      floor: 1,
      hasProjector: false
    },
    {
      id: 4,
      name: 'Auditorium',
      building: 'Main Building',
      capacity: 200,
      floor: 0,
      hasProjector: true
    },
    {
      id: 5,
      name: 'Room D302',
      building: 'Engineering Wing',
      capacity: 35,
      floor: 3,
      hasProjector: true
    }
  ];

  getRooms(): Observable<Room[]> {
    return of(this.rooms);
  }

  getRoom(id: number): Observable<Room | undefined> {
    return of(this.rooms.find(r => r.id === id));
  }

  addRoom(room: Room): Observable<Room[]> {
    this.rooms.push(room);
    return of(this.rooms);
  }

  deleteRoom(id: number): Observable<Room[]> {
    this.rooms = this.rooms.filter(r => r.id !== id);
    return of(this.rooms);
  }
}
