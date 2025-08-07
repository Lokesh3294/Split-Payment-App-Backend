import { Jwt } from './../../node_modules/@types/jsonwebtoken/index.d';
import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import mongoose from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { SignupDto } from './DTOs/signup.dto';
import * as bcrypt from 'bcrypt'
import { LoginDto } from './DTOs/login.dto';
import { find } from 'rxjs';
import { error } from 'console';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name)
        private userModel: mongoose.Model<User>,
        private JwtService: JwtService
    ) {}

    async signup(data: SignupDto): Promise<{Message: String , accessToken: string, userData: {}}> {
        const { userName, email, password } = data;
        const hashedPswd = await bcrypt.hash(password, 10)
        const res = await this.userModel.create({
            userName,
            email, 
            password: hashedPswd
        })
        if(!res) {
            throw new Error('Unable to Create User!!')
        }
        const token = await this.JwtService.sign({id: res._id});
        console.log(`${res.userName} Signup Completed Successfully!`);

        return { 
            Message: 'SignUp Completed Successfully!',
            accessToken: token,
            userData: {
                userName: res.userName,
                email: res.email
            }
         }
    }

    async login(data: LoginDto): Promise<{Message: String , accessToken: string, userData: {}}> {
        const { email, password } = data;

        const findUser = await this.userModel.findOne({email});
        console.log('User Found => ',findUser);
        if(!findUser) {
            throw new NotFoundException(`User doesn't exist, Please Signup!!`);
        }
         const checkPswd = await bcrypt.compare(password, findUser.password);
         if(!checkPswd) {
            console.log('Invalid Password!')
            throw new UnauthorizedException('Invalid Credentials, Please try again!!');
         }

         const payload = {
            _id: findUser.id,
            userName: findUser.userName,
            email: findUser.email,
         }
         const token = await this.JwtService.signAsync(payload);
         console.log(`${findUser.userName} LoggedIn Successfully!!`);
         return { 
            Message: `${findUser.userName} LoggedIn Successfully!`,
            accessToken: token,
            userData: {
                userName: findUser.userName,
                email: findUser.email
            }
          }
    }

    async sample() {
        return 'Checking the Api'
    }

}
