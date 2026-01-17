import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './modules/user/user.module';
import { MuscleGroupModule } from './modules/muscle-group/muscle-group.module';
import { SubMuscleGroupModule } from './modules/sub-muscle-group/sub-muscle-group.module';
import { WorkoutModule } from './modules/workout/workout.module';
import { SetModule } from './modules/set/set.module';
import { UserWorkoutModule } from './modules/user-workout/user-workout.module';
import { SessionModule } from './modules/session/session.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        TypeOrmModule.forRoot({
            type: 'mongodb',
            url: process.env.MONGODB_URI || 'mongodb://localhost:27017/',
            database: process.env.MONGODB_DB_NAME || 'fitcycle',
            synchronize: true, // Set to false in production
            logging: true,
            entities: [__dirname + '/**/*.schema{.ts,.js}'],
            useNewUrlParser: true,
            useUnifiedTopology: true,
        } as any),
        UserModule,
        MuscleGroupModule,
        SubMuscleGroupModule,
        WorkoutModule,
        SetModule,
        UserWorkoutModule,
        SessionModule,
        AuthModule,
    ],
})
export class AppModule { }
