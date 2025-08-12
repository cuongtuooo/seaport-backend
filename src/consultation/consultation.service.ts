import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateConsultationDto } from './dto/create-consultation.dto';
import { UpdateConsultationDto } from './dto/update-consultation.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Consultation, ConsultationDocument } from './schemas/consultation.schemas';
import { SoftDeleteModel } from 'soft-delete-plugin-mongoose';
import aqp from 'api-query-params';
import mongoose from 'mongoose';

@Injectable()
export class ConsultationService {
  constructor(
    @InjectModel(Consultation.name)
    private consultationModel: SoftDeleteModel<ConsultationDocument>,
    ) { }

  async create(createConsultationDto: CreateConsultationDto) {
    const { name,company,inbox,phone } = createConsultationDto;

    const isExist = await this.consultationModel.findOne({ name });
    if (isExist) {
      throw new BadRequestException(`consultation with name "${name}" already exists`);
    }

    const newConsultation = await this.consultationModel.create({
      name, company, inbox, phone
    });

    return {
      id: newConsultation ?._id,
      createdAt: newConsultation ?.createdAt,
    };
  }

  async findAll(currentPage: number, limit: number, qs: any) {
    const { filter, sort, projection, population } = aqp(qs);

    delete filter.current;
    delete filter.pageSize;

    const offset = (+currentPage - 1) * (+limit || 10);
    const totalItems = await this.consultationModel.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / (limit || 10));

    const result = await this.consultationModel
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
      throw new BadRequestException(`Invalid order id: ${id}`);
    }
    
    return await this.consultationModel.findOne({ _id: id });
  }

  update(id: number, updateConsultationDto: UpdateConsultationDto) {
    return `This action updates a #${id} consultation`;
  }

  remove(id: number) {
    return `This action removes a #${id} consultation`;
  }
}
