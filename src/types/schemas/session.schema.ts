import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('sessions')
export class Session {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    user_id: ObjectId;

    @Column()
    workout_id: ObjectId;

    @Column()
    started_at: Date;

    @Column({ nullable: true })
    ended_at: Date;

    @Column({ nullable: true })
    notes: string;
}
