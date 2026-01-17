import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Get('google')
    @UseGuards(GoogleAuthGuard)
    @ApiOperation({ summary: 'Initiate Google OAuth login' })
    @ApiResponse({ status: 200, description: 'Redirects to Google login' })
    async googleAuth(@Req() req) {
        // Guard redirects to Google
    }

    @Get('google/callback')
    @UseGuards(GoogleAuthGuard)
    @ApiOperation({ summary: 'Google OAuth callback' })
    @ApiResponse({ status: 302, description: 'Redirects to frontend with access token' })
    async googleAuthRedirect(@Req() req, @Res({ passthrough: false }) res: Response) {
        console.log('🔵 Google callback endpoint hit!');
        console.log('🔵 Request user:', req.user);

        try {
            // 1. Kullanıcıyı login yap ve token al
            const result = await this.authService.googleLogin(req);

            console.log('✅ Google login result:', result);

            if (!result || !result.accessToken) {
                console.error('❌ No access token in result:', result);
                return res.redirect(`http://localhost:3001/auth/callback?error=no_token`);
            }

            // 2. JSON döndürmek yerine FRONTEND'e yönlendir (Redirect)
            // accessToken'ı URL'e "token" parametresi olarak ekle (code değil!)
            console.log('🚀 Redirecting to frontend with token...');
            return res.redirect(`http://localhost:3001/auth/callback?token=${result.accessToken}`);
        } catch (error) {
            console.error('❌ Google auth callback error:', error);
            console.error('❌ Error stack:', error.stack);
            return res.redirect(`http://localhost:3001/auth/callback?error=server_error`);
        }
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: 'Get current user profile (requires JWT token)' })
    @ApiResponse({ status: 200, description: 'Returns user profile' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async getProfile(@Req() req) {
        return req.user;
    }

    @Get('test')
    @ApiOperation({ summary: 'Test auth endpoint' })
    @ApiResponse({ status: 200, description: 'Auth module is working' })
    test() {
        return {
            message: 'Auth module is working!',
            endpoints: {
                login: 'GET /api/auth/google',
                callback: 'GET /api/auth/google/callback',
                profile: 'GET /api/auth/profile (requires JWT token in Authorization header)',
            },
        };
    }
}
