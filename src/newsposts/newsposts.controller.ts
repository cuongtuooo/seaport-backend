import {
  Controller, Get, Post, Body, Patch, Param, Delete, Query
} from '@nestjs/common';
import { CreateNewspostDto } from './dto/create-newspost.dto';
import { UpdateNewspostDto } from './dto/update-newspost.dto';
import { Public, ResponseMessage, User } from 'src/decorator/customize';
import { IUser } from 'src/users/users.interface';
import { NewspostService } from './newsposts.service';

@Controller('newspost')
export class NewspostController {
  constructor(private readonly newspostService: NewspostService) { }

  @Post()
  @ResponseMessage('Create new Newspost')
  create(@Body() createDto: CreateNewspostDto, @User() user: IUser) {
    return this.newspostService.create(createDto, user);
  }

  @Get()
  @Public()
  @ResponseMessage('Fetch list of Newspost')
  findAll(
    @Query('current') currentPage: string,
    @Query('pageSize') limit: string,
    @Query() qs: any
  ) {
    return this.newspostService.findAll(+currentPage, +limit, qs);
  }

  @Get(':id')
  @Public()
  @ResponseMessage('Get newspost detail')
  findOne(@Param('id') id: string) {
    return this.newspostService.findOne(id);
  }

  @Patch(':id')
  @ResponseMessage('Update newspost')
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateNewspostDto,
    @User() user: IUser
  ) {
    return this.newspostService.update(id, updateDto, user);
  }

  @Delete(':id')
  @ResponseMessage('Delete newspost')
  remove(@Param('id') id: string, @User() user: IUser) {
    return this.newspostService.remove(id, user);
  }
}
