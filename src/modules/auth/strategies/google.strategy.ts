import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(private configService: ConfigService) {
        const clientID = configService.get<string>('GOOGLE_CLIENT_ID');
        const clientSecret = configService.get<string>('GOOGLE_CLIENT_SECRET');
        const callbackURL = configService.get<string>('GOOGLE_CALLBACK_URL');

        console.log('Google OAuth Config:');
        console.log('  Client ID:', clientID);
        console.log('  Client Secret:', clientSecret ? '***' + clientSecret.slice(-4) : 'MISSING');
        console.log('  Callback URL:', callbackURL);

        super({
            clientID,
            clientSecret,
            callbackURL,
            scope: ['email', 'profile'],
            passReqToCallback: false,
        });
    }

    async validate(
        accessToken: string,
        refreshToken: string,
        profile: any,
        done: VerifyCallback,
    ): Promise<any> {
        try {
            console.log('🟢 Google OAuth validate called');
            console.log('🟢 Profile ID:', profile?.id);
            console.log('🟢 Email:', profile?.emails?.[0]?.value);
            console.log('🟢 Name:', profile?.name);

            const { name, emails, photos } = profile;
            const user = {
                email: emails[0].value,
                firstName: name.givenName,
                lastName: name.familyName,
                picture: photos?.[0]?.value,
                accessToken,
                refreshToken,
            };

            console.log('🟢 User object created:', { email: user.email, firstName: user.firstName });
            done(null, user);
        } catch (error) {
            console.error('🔴 Google OAuth validate error:', error);
            console.error('🔴 Error stack:', error.stack);
            done(error, null);
        }
    }
}
