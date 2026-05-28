export interface Course {
    id: number;
    name: string;
    description: string;
    year: number;
}

export interface Room {
    id: number;
    number: string;
    location: number;
    locationName?: string;
}

export enum RoomLocation {
    CTAS1 = 0,
    CTAS2 = 1,
    CT = 2
}

export interface Student {
    id: number;
    name: string;
    cpf: string;
    maritalStatus: string;
    nationality: string;
    birthDate: string;
    courseId: number;
    courseName?: string;
}

export interface Scheduling {
    id: number;
    roomId: number;
    roomNumber?: string;
    roomLocation?: string;
    date: string;
    period: number;
    periodName?: string;
}

export enum SchedulingPeriod {
    Morning = 0,
    Afternoon = 1
}
