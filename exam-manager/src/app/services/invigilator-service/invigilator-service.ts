import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Invigilator } from '../../models/invigilator.model';

@Injectable({
  providedIn: 'root',
})
export class InvigilatorService {
  
  invigilators: Invigilator[] = [
    {
      id: 1,
      name: 'Dr. John Smith',
      email: 'john.smith@university.edu',
      phone: '+1-555-0101',
      department: 'Mathematics'
    },
    {
      id: 2,
      name: 'Prof. Sarah Johnson',
      email: 'sarah.j@university.edu',
      phone: '+1-555-0102',
      department: 'Physics'
    },
    {
      id: 3,
      name: 'Dr. Michael Brown',
      email: 'mbrown@university.edu',
      phone: '+1-555-0103',
      department: 'Computer Science'
    },
    {
      id: 4,
      name: 'Prof. Emily Davis',
      email: 'emily.davis@university.edu',
      phone: '+1-555-0104',
      department: 'Chemistry'
    }
  ];

  getInvigilators(): Observable<Invigilator[]> {
    return of(this.invigilators);
  }

  getInvigilator(id: number): Observable<Invigilator | undefined> {
    return of(this.invigilators.find(i => i.id === id));
  }

  addInvigilator(invigilator: Invigilator): Observable<Invigilator[]> {
    this.invigilators.push(invigilator);
    return of(this.invigilators);
  }

  deleteInvigilator(id: number): Observable<Invigilator[]> {
    this.invigilators = this.invigilators.filter(i => i.id !== id);
    return of(this.invigilators);
  }
}
