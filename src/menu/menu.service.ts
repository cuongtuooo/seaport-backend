import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { SoftDeleteModel } from 'soft-delete-plugin-mongoose';
import mongoose from 'mongoose';
import aqp from 'api-query-params';
import { IUser } from 'src/users/users.interface';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Menu, MenuDocument } from './schemas/menu.schemas';

@Injectable()
export class MenuService {
  constructor(
    @InjectModel(Menu.name)
    private menuModel: SoftDeleteModel<MenuDocument>,
  ) { }

  async create(createMenuDto: CreateMenuDto, user: IUser) {
    const { name } = createMenuDto;

    const isExist = await this.menuModel.findOne({ name });
    if (isExist) {
      throw new BadRequestException(`Menu with name "${name}" already exists`);
    }

    const newMenu = await this.menuModel.create({
      name,
      createdBy: {
        _id: user._id,
        email: user.email,
      },
    });

    return {
      id: newMenu?._id,
      createdAt: newMenu?.createdAt,
    };
  }

  async findAll(currentPage: number, limit: number, qs: any) {
    const { filter, sort, projection, population } = aqp(qs);

    delete filter.current;
    delete filter.pageSize;

    const offset = (+currentPage - 1) * (+limit || 10);
    const totalItems = await this.menuModel.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / (limit || 10));

    const result = await this.menuModel
      .find(filter, projection)
      .skip(offset)
      .limit(+limit || 10)
      .sort(sort as any)
      .populate(population)
      .exec();

    return {
      meta: {
        current: currentPage,
        pageSize: limit,
        pages: totalPages,
        total: totalItems,
      },
      result,
    };
  }

  async findOne(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid menu id: ${id}`);
    }

    return await this.menuModel.findOne({ _id: id });
  }

  async update(id: string, updateMenuDto: UpdateMenuDto, user: IUser) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid menu id: ${id}`);
    }

    return await this.menuModel.updateOne(
      { _id: id },
      {
        ...updateMenuDto,
        updatedBy: {
          _id: user._id,
          email: user.email,
        },
      },
    );
  }

  async remove(id: string, user: IUser) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid menu id: ${id}`);
    }

    await this.menuModel.updateOne(
      { _id: id },
      {
        deletedBy: {
          _id: user._id,
          email: user.email,
        },
      },
    );

    return await this.menuModel.softDelete({ _id: id });
  }
}
