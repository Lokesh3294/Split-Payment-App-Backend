import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { AuthModule } from "src/auth/auth.module";
import { MongooseModule } from "@nestjs/mongoose";
import { User, userSchema } from "src/auth/schemas/user.schema";


@Module({
    imports: [
        MongooseModule.forFeature([
            { name: User.name, schema: userSchema }
        ]),
        AuthModule],
    controllers: [UserController],
    providers: [UserService]
})
export class UserModule {}