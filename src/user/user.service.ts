import { Injectable } from '@nestjs/common';
import { UserDto } from '../models/dto/user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/models/user.model';
import { RegisterDto } from 'src/models/dto/register.dto';
import { Model } from 'mongoose';

@Injectable()
export class UserService {


    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    private users: any = [
        {
            id: 1,
            name: "Test"
        },
        {
            id: 2,
            name: 'Priyanka'
        }
    ]

    getAllUsers() {
        return this.users;
    }

    getUser(id: number) {
        const user = this.users.find((user) => user.id === id);

        if (!user) {
            throw new Error("User not Found");
        }

        return user;
    }

    addUser(user: UserDto) {
        const id = Date.now();
        this.users.push({
            id: id,
            ...user
        })

        return this.getUser(id);
    }

    getHello(): string {
        return 'hello';
    }

    async create(registerDto: RegisterDto): Promise<User> {
        const createUser = new this.userModel(registerDto);
        return await createUser.save();
    }

    async getUserByEmail(email: string) {
        return await this.userModel.findOne({ email });
    }
}
