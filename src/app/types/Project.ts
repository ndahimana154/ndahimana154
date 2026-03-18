import { UUIDTypes } from 'uuid';

export interface Project {
    id: UUIDTypes;
    title: string;
    description: string;
    category: string;
    startTime: Date;
    endTime: Date;
    technologies: string;
    url: string;
    images: string;
    createdAt: Date;
    updatedAt: Date;
}
