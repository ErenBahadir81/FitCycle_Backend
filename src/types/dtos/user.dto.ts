import { IsString, IsEmail, IsOptional, MinLength, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ description: 'User first name', example: 'John', minLength: 2, maxLength: 50 })
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    name: string;

    @ApiProperty({ description: 'User last name', example: 'Doe', minLength: 2, maxLength: 50 })
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    surname: string;

    @ApiProperty({ description: 'Unique username', example: 'johndoe', minLength: 3, maxLength: 30 })
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    username: string;

    @ApiProperty({ description: 'User email address', example: 'john@example.com' })
    @IsEmail()
    mail: string;

    @ApiPropertyOptional({ description: 'Google OAuth access token' })
    @IsOptional()
    @IsString()
    google_access_token?: string;

    @ApiPropertyOptional({ description: 'Google OAuth refresh token' })
    @IsOptional()
    @IsString()
    google_refresh_token?: string;
}

export class UpdateUserDto extends PartialType(CreateUserDto) { }
