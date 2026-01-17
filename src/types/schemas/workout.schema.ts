import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

export interface WorkoutMuscle {
    muscleId: ObjectId;
    percent: number;
}

@Entity('workouts')
export class Workout {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    name: string;

    @Column()
    target_rir_avg: number;

    @Column()
    est_duration_sec: number;

    @Column(() => Array)
    muscles: WorkoutMuscle[];

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
