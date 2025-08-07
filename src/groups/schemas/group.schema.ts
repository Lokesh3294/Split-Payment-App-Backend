import { Type } from 'class-transformer';
import { from } from 'form-data';
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ValidateNested } from 'class-validator';


export type GroupDocument = Group & Document;

@Schema({ _id: false })
export class GroupMember {
    @Prop({ required: true })
    name: string

    @Prop({required: true })
    email: string

    @Prop()
    memberId: number

    @Prop({ default: 0 })
    balanceAmount: number
}

export const GroupMemberSchema = SchemaFactory.createForClass(GroupMember)


@Schema({ _id: false })
export class Payments {

    @Prop()
    amount: number

    @Prop({
        type: Date,
        default: Date.now
    })
    date: Date

    @Prop()
    from: string

    @Prop()
    to: string

    @Prop()
    note: string

    @Prop()
    paymentId: number
}
export const PaymentsSchema = SchemaFactory.createForClass(Payments);

@Schema({ _id: false })
export class Expense {

    @Prop( )
    expenseId: number

    @Prop()
    name: string

    @Prop()
    amount: number

    @Prop()
    category: string

    @Prop({
        type: Date,
        default: Date.now
    })
    date: Date

    @Prop()
    paidBy: string

    @Prop()
    splitType: string
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense)

@Schema({
    timestamps: true
})
export class Group {

    @Prop({
        required: true
    })
    groupName: string

    @Prop({
        required: true,
        unique: true,
        type: Number
    })
    groupId: number

    @Prop({
        type: [GroupMemberSchema],
        default: [],
        required: true
    })
    groupMembers: GroupMember[]

    @Prop({
        required: true
    })
    category: string

    @Prop({
        required: true
    })
    description: string

    @Prop({
        type: [PaymentsSchema],
        default: []
    })
    payments: Payments[]

    @Prop({
        type: Date,
        default: Date.now
    })
    date: Date

    @Prop({
        type: [ExpenseSchema],
        default: [],
    })
    @ValidateNested({ each: true })
    @Type(() => Expense)
    expenses: Expense[];

    @Prop({
        default: 0,
        type: Number
    })
    expenseCounter: number

     @Prop({
        default: 0
    })
    paymentsCounter: number

     @Prop({
        default: 0
    })
    memberCounter: number

    @Prop({
        default: 0
    })
    totalAmount: number
}

export const GroupSchema = SchemaFactory.createForClass(Group)

GroupSchema.set('toJSON', {
    transform: (_, ret: any) => {
        delete ret?.__v;
        delete ret?.expenseCounter;
        delete ret?.memberCounter;
        delete ret?.paymentsCounter;
        delete ret?.createdAt;
        delete ret?.updatedAt;
        delete ret?._id;
        return ret
    }
})