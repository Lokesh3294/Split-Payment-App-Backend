import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { User } from "src/auth/schemas/user.schema";


@Injectable()
export class UserService {
   constructor(
    @InjectModel(User.name)
    private userModel: Model<User>
   ) {}

   async findUsers() {
    const users = await this.userModel.find();
    if(users.length === 0) {
        return 'No Users Found, Create New one'
    }
    return users
   }

   async deleteUsers() {
    const deleteAllUsers = await this.userModel.deleteMany();
    console.log(deleteAllUsers)
    return {
        message: 'All existing users are deleted, Create New Users!!'
    }
   }

}