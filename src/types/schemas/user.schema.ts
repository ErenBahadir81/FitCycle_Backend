import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('users')
export class User {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    name: string;

    @Column()
    surname: string;

    @Column({ unique: true })
    username: string;

    @Column({ unique: true })
    mail: string;

    @Column({ nullable: true })
    google_access_token: string;

    @Column({ nullable: true })
    google_refresh_token: string;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
