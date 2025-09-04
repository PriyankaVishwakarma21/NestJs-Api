import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post, UseGuards, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { FirwallGuard } from 'src/firwall/firwall.guard';

@Controller('user')
export class UserController {

    // Dependency Injection
    constructor(private readonly userService: UserService) { }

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
            throw new NotFoundException(error.message);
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

}
