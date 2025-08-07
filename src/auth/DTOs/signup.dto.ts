import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class SignupDto{

    @IsNotEmpty()
    @IsString()
    readonly userName: string

    @IsNotEmpty()
    @IsEmail()
    readonly email: string

    @IsNotEmpty()
    @IsString()
    readonly password: string
}