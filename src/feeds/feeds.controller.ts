import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { FeedsService } from './feeds.service';
import { JwtAuthGuard } from 'src/jwt-auth.guard';
import { CreateFeedDto } from './dto/create-feed.dto';

@UseGuards(JwtAuthGuard)
@Controller('feeds')
export class FeedsController {
    constructor(private readonly feedService: FeedsService) {}
    
    @Get()
    getFeeds() {
        return this.feedService.getFeedsWithUsers();
    }

    @Post()
    createdFeed(
        @Body() feed: CreateFeedDto, 
        @Req() request: Request & { user: { id:number } },
    ) {
        const userID = request.user.id;
        return this.feedService.createFeed({...feed}, userID);
    }

    @Delete(':id')
    deleteFeed(@Param('id') id: number) {
        return this.feedService.deleteFeed(id);
    }
}
