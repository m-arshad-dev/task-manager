export class Task {
    id: number;
    title: string;
    description?: string;
    status: 'todo' | 'in-progress'| 'done';
    userId: number;
    boardId: number;
}