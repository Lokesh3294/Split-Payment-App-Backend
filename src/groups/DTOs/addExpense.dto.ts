import { IsNumber, IsString, MaxLength } from "class-validator";


export class AddExpensesDto {

    @IsString()
    @MaxLength(25)
    readonly name: string

    @IsNumber()
    readonly amount: number

    @IsString()
    readonly category: string

    @IsString()
    readonly paidBy: string

    @IsString()
    readonly splitType: string

}