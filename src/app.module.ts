import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { GroupsModule } from './groups/groups.module';
import { CommonModule } from './common/common.module';
import { UserModule } from './users/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true
    }),
    MongooseModule.forRoot(
      'mongodb+srv://Lokesh01:Lokesh%40unify12@mycluster.8gl2klt.mongodb.net/Split-Payment-App?retryWrites=true&w=majority&appName=MyCluster'
    ),
    AuthModule,
    GroupsModule,
    CommonModule,
    UserModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
