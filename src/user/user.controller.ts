import { Body, Controller, Get, InternalServerErrorException, NotFoundException, Param, ParseIntPipe, Post, UseGuards, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from '../models/dto/user.dto';
import { FirwallGuard } from 'src/firwall/firwall.guard';
import { User } from './interfaces/user.interface';
import { RegisterDto } from 'src/models/dto/register.dto';
import { LoginDto } from 'src/models/dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class UserController {

    // Dependency Injection
    constructor(private readonly userService: UserService, private readonly jwtService: JwtService) { }

    @Get()
    getAllUsers() {
        return this.userService.getAllUsers();
    }

    // @Get(':id')
    // getUser(@Param('id') id: string) {
    //     try {
    //         return this.userService.getUser(+id);// Convert string to number | TypeCast
    //     } catch (error) {
    //         throw new NotFoundException(error.message);
    //     }
    // }

    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id: number) {
        /**
         * In the query always come data in string formate user Pipe to tranformate data and validate data. 
         * here we are tranforming data
         */
        try {
            return this.userService.getUser(id);
        } catch (error) {
            throw error;
        }
    }

    // @Post()
    // addUser(@Body(new ValidationPipe()) user: UserDto) {
    //     return this.userService.addUser(user);
    // }

    @Post()
    @UseGuards(FirwallGuard) // Protect endPoints
    addUser(@Body(new ValidationPipe({ transform: true })) user: UserDto) { // here we are telling
        return this.userService.addUser(user);
    }

    @Post('/register')
    async create(@Body() user: RegisterDto) {
        try {
            const data = await this.userService.create(user);
            return {
                statusCode: 201,
                message: 'User registered successfully',
                data,
            };

        } catch (error) {
            throw error;
        }
    }

    @Post('/login')
    async login(@Body() credentials: LoginDto) {
        try {

            const { email, password } = credentials;
            const user = await this.userService.getUserByEmail(email);

            if (!user) return { statusCode: 404, message: 'User Not Found' };

            const match = await bcrypt.compare(password, user.password)

            if (!match) return { statusCode: 404, message: 'Invalid email and password, try again' };
            const token = await this.jwtService.sign(
                { id: user.id, email: user.email, role: user.role },
                {
                    secret: `${process.env.JWT_SECRET}`,
                    expiresIn: `${process.env.JWT_EXPIRES}`,
                },
            );

            return { statusCode: 200, message: 'Login Successfully', token };

        } catch (error) {
            throw error; // error handled by AllExceptionFilter
        }
    }

}
