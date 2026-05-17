import { Module } from '@nestjs/common';
import { FeedsService } from './feeds.service';
import { FeedsController } from './feeds.controller';
import { User } from 'src/users/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Feed } from './feed.entity';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [
      TypeOrmModule.forFeature([User, Feed]),
      JwtModule.register({
        secret: 'random-secret-key-1234',
        signOptions: { expiresIn: '600m' },
    }),
  ],
  providers: [FeedsService],
  controllers: [FeedsController],
})
export class FeedsModule {}
