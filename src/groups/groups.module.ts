import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';
import { Group, GroupSchema } from './schemas/group.schema';
import { CommonModule } from 'src/common/common.module';
import { GroupService } from './groups.service';
import { GroupController } from './groups.controller';
import { Counter, CounterSchema } from 'src/common/schemas/counter.schema';
import { AuthModule } from 'src/auth/auth.module';
import { User, userSchema } from 'src/auth/schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Group.name, schema: GroupSchema},
      {name: Counter.name, schema: CounterSchema},
      {name: User.name, schema: userSchema}
  ]),
  CommonModule,
  AuthModule
  ],
  controllers: [GroupController],
  providers: [GroupService]
})
export class GroupsModule {}
