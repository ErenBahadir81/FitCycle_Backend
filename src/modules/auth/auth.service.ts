import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { User } from '../../types/schemas/user.schema';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: MongoRepository<User>,
        private jwtService: JwtService,
    ) { }

    async googleLogin(req: any) {
        console.log('🟡 AuthService.googleLogin called');

        if (!req.user) {
            console.error('🔴 No user in request!');
            return { message: 'No user from google' };
        }

        const { email, firstName, lastName, accessToken, refreshToken } = req.user;
        console.log('🟡 User data from request:', { email, firstName, lastName });

        // Check if user exists
        let user = await this.userRepository.findOne({
            where: { mail: email } as any,
        });

        console.log('🟡 Existing user found:', !!user);

        // If user doesn't exist, create new user
        if (!user) {
            console.log('🟡 Creating new user...');
            const username = email.split('@')[0];
            user = this.userRepository.create({
                name: firstName || '',
                surname: lastName || '',
                username: username,
                mail: email,
                google_access_token: accessToken,
                google_refresh_token: refreshToken,
            });
            await this.userRepository.save(user);
            console.log('✅ New user created:', user.id);
        } else {
            console.log('🟡 Updating existing user tokens...');
            // Update tokens
            user.google_access_token = accessToken;
            user.google_refresh_token = refreshToken;
            await this.userRepository.save(user);
            console.log('✅ User tokens updated');
        }

        // Generate JWT token
        const payload = { email: user.mail, sub: user.id.toString() };
        const jwtToken = this.jwtService.sign(payload);

        console.log('✅ JWT token generated');

        return {
            message: 'User information from google',
            user: {
                id: user.id,
                email: user.mail,
                name: user.name,
                surname: user.surname,
                username: user.username,
            },
            accessToken: jwtToken,
        };
    }

    async validateUser(userId: string) {
        const user = await this.userRepository.findOne({
            where: { _id: userId } as any,
        });
        return user;
    }
}
