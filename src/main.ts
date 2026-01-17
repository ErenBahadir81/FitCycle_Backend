import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Global validation pipe
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    // CORS configuration
    app.enableCors({
        origin: true,
        credentials: true,
    });

    // API prefix
    app.setGlobalPrefix('api');

    // Swagger Configuration
    const config = new DocumentBuilder()
        .setTitle('FitCycle API')
        .setDescription('Fitness tracking backend API with comprehensive workout and muscle group management')
        .setVersion('1.0')
        .addTag('Users', 'User management and authentication')
        .addTag('Muscle Groups', 'Top-level muscle group classifications')
        .addTag('Sub Muscle Groups', 'Detailed muscle group subdivisions')
        .addTag('Workouts', 'Workout program templates')
        .addTag('Sets', 'Exercise set templates within workouts')
        .addTag('User Workouts', 'User workout performance logs')
        .addTag('Sessions', 'Workout session tracking')
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document, {
        customSiteTitle: 'FitCycle API Documentation',
        customfavIcon: 'https://nestjs.com/img/logo_text.svg',
        customCss: '.swagger-ui .topbar { display: none }',
    });

    const port = process.env.PORT || 3000;
    await app.listen(port);

    console.log(`🚀 FitCycle Backend is running on: http://localhost:${port}/api`);
    console.log(`📚 Swagger documentation is available at: http://localhost:${port}/api/docs`);
}

bootstrap();
