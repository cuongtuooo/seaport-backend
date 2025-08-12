import {
  Controller, Get, Post, Body, Patch, Param, Delete, Query
} from '@nestjs/common';
import { MenuService } from './menu.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Public, ResponseMessage, User } from 'src/decorator/customize';
import { IUser } from 'src/users/users.interface';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) { }

  @Post()
  @ResponseMessage('Create new Menu')
  create(@Body() createMenuDto: CreateMenuDto, @User() user: IUser) {
    return this.menuService.create(createMenuDto, user);
  }

  @Get()
  @Public()
  @ResponseMessage('Fetch list of Menu')
  findAll(
    @Query('current') currentPage: string,
    @Query('pageSize') limit: string,
    @Query() qs: any
  ) {
    return this.menuService.findAll(+currentPage, +limit, qs);
  }

  @Get(':id')
  @Public()
  @ResponseMessage('Get menu detail')
  findOne(@Param('id') id: string) {
    return this.menuService.findOne(id);
  }

  @Patch(':id')
  @ResponseMessage('Update menu')
  update(
    @Param('id') id: string,
    @Body() updateMenuDto: UpdateMenuDto,
    @User() user: IUser
  ) {
    return this.menuService.update(id, updateMenuDto, user);
  }

  @Delete(':id')
  @ResponseMessage('Delete menu')
  remove(@Param('id') id: string, @User() user: IUser) {
    return this.menuService.remove(id, user);
  }
}
