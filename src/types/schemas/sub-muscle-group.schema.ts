import { Entity, ObjectIdColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity('sub_muscle_groups')
export class SubMuscleGroup {
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    muscle_group_id: ObjectId;

    @Column()
    name: string;

    @Column()
    technical_name: string;

    @Column()
    function_description: string;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
