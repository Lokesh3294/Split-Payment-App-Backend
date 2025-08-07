import { Type } from "class-transformer";
import { IsArray, IsOptional, IsString, ValidateNested } from "class-validator";


export class AddNewMembers {
    
    @IsString()
    readonly name: string

    @IsString()
    readonly email: string
}


export class UpdateGroup {

    @IsString()
    @IsOptional()
    readonly groupName: string

    @IsString()
    @IsOptional()
    readonly category: string

    @IsString()
    @IsOptional()
    readonly description: string

    @IsOptional()
    @IsArray()
    @ValidateNested({
        each: true
    })
    @Type(() => AddNewMembers)
    readonly newMembers?: AddNewMembers[]
}