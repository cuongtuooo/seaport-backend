import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { SoftDeleteModel } from 'soft-delete-plugin-mongoose';
import { CreateNewspostDto } from './dto/create-newspost.dto';
import { UpdateNewspostDto } from './dto/update-newspost.dto';
import { IUser } from 'src/users/users.interface';
import mongoose from 'mongoose';
import aqp from 'api-query-params';
import { Newspost, NewspostDocument } from './schemas/newspost.schemas';

@Injectable()
export class NewspostService {
  constructor(
    @InjectModel(Newspost.name)
    private newspostModel: SoftDeleteModel<NewspostDocument>,
  ) { }

  async create(createDto: CreateNewspostDto, user: IUser) {
    const { name, mainText, menu,image } = createDto;

    const isExist = await this.newspostModel.findOne({ name });
    if (isExist) {
      throw new BadRequestException(`Newspost with name "${name}" already exists`);
    }

    const newPost = await this.newspostModel.create({
      name,
      mainText,
      menu,
      image,
      createdBy: {
        _id: user._id,
        email: user.email,
      },
    });

    return {
      id: newPost._id,
      createdAt: newPost.createdAt,
    };
  }

  async findAll(currentPage: number, limit: number, qs: any) {
    const { filter, sort, projection, population } = aqp(qs);

    delete filter.current;
    delete filter.pageSize;

    const offset = (+currentPage - 1) * (+limit || 10);
    const totalItems = await this.newspostModel.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / (+limit || 10));

    const result = await this.newspostModel
      .find(filter, projection)
      .skip(offset)
      .limit(+limit || 10)
      .sort(sort as any)
      .populate({ path: 'menu' })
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
      throw new BadRequestException(`Invalid newspost id: ${id}`);
    }

    return await this.newspostModel
      .findOne({ _id: id })
      .populate({ path: 'menu' });
  }

  async update(id: string, updateDto: UpdateNewspostDto, user: IUser) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid newspost id: ${id}`);
    }

    return await this.newspostModel.updateOne(
      { _id: id },
      {
        ...updateDto,
        updatedBy: {
          _id: user._id,
          email: user.email,
        },
      },
    );
  }

  async remove(id: string, user: IUser) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException(`Invalid newspost id: ${id}`);
    }

    await this.newspostModel.updateOne(
      { _id: id },
      {
        deletedBy: {
          _id: user._id,
          email: user.email,
        },
      },
    );

    return await this.newspostModel.softDelete({ _id: id });
  }
}
