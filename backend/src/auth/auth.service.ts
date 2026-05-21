import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
  ) {}

  async googleLogin(req: any) {
    if (!req.user) {
      throw new Error('No user from google');
    }

    const user = await this.usersService.findOrCreate({
      email: req.user.email,
      name: req.user.name,
      avatar: req.user.avatar,
      googleId: req.user.googleId,
    });

    const payload = {
      email: user.email,
      sub: user._id,
      name: user.name,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
