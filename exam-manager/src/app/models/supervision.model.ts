import { Exam } from './exam.model';
import { Room } from './room.model';
import { Invigilator } from './invigilator.model';

export interface Supervision {
    id: number;
    exam: Exam;
    room: Room;
    invigilators: Invigilator[];
    status: 'scheduled' | 'in-progress' | 'completed';
}