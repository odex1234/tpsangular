export interface Exam {
    id: number,
    title: string,
    subject: string,
    date: string,
    startTime: string,
    duration: number,
    roomId?: number,
    invigilatorIds?: number[]
}