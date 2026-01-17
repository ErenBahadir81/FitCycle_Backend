import { Entity, ObjectIdColumn, Column, CreateDateColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('user_workouts')
export class UserWorkout {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    user_id: ObjectId;

    @Column()
    workout_id: ObjectId;

    @Column()
    set_id: ObjectId;

    @Column()
    reps: number;

    @Column()
    weight: number;

    @Column()
    rir: number;

    @Column()
    set_index: number;

    @Column({ nullable: true })
    session_id: ObjectId;

    @CreateDateColumn()
    created_at: Date;
}
