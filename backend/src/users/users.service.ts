import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async findOrCreate(profile: { email: string; name: string; googleId: string; avatar: string }): Promise<UserDocument> {
    const user = await this.findByEmail(profile.email);
    if (user) {
      return user;
    }
    const newUser = new this.userModel(profile);
    return newUser.save();
  }
}
