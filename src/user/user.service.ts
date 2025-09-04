import { Injectable } from '@nestjs/common';
import { UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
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

        if(!user){
            throw new Error("User not Found");
        }

        return user;
    }

    addUser(user:UserDto){
        const id = Date.now();
        this.users.push({
            id: id,
            ...user
        })

        return this.getUser(id);
    }
}
