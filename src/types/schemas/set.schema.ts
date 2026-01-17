import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('sets')
export class Set {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    workout_id: ObjectId;

    @Column()
    exercise_name: string;

    @Column()
    order_index: number;

    @Column()
    rest_timer_sec: number;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
