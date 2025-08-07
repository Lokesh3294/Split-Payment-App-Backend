import { IsNumber, IsOptional, IsString, MaxLength } from "class-validator";


export class PaymentsDto {

    @IsNumber()
    readonly amount : number

    @IsString()
    readonly from : string

    @IsString()
    readonly to : string

    @IsString()
    @IsOptional()
    @MaxLength(200)
    readonly note : string

}