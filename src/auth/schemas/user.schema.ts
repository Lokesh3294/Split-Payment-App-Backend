import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({
    timestamps: true
})
export class User {
    @Prop()
    userName: string

    @Prop({
        unique: [ true, "This email is already taken!" ]
    })
    email: string

    @Prop()
    password: string
}

export const userSchema = SchemaFactory.createForClass(User)