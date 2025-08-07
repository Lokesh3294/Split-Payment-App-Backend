import { Type } from "class-transformer";
import { IsArray, IsDate, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, ValidateNested } from "class-validator";


export class MembersDto {

    @IsString()
    readonly name: string

    @IsEmail()
    readonly email: string

    // @IsNumber()
    // readonly balanceAmount: number
}

export class CreateGroupDto{

    @IsString()
    @IsNotEmpty()
    readonly groupName: string

    @IsString()
    @IsNotEmpty()
    readonly category: string
     
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    readonly description: string

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => MembersDto)
    readonly groupMembers: MembersDto[]

   
    // @IsNumber()
    // readonly totalAmount: number
}