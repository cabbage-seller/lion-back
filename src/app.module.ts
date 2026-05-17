import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { FeedsModule } from './feeds/feeds.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
            type: 'mysql',
        host: '34.47.104.64',
        port: 3306,
        username: 'admin',
        password: '!Boin30311',
        database: 'twitter',
        ssl: { rejectUnauthorized: false },
        autoLoadEntities: true,
        synchronize: false,
      }),
    UsersModule, FeedsModule],


  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
