import { PartialType } from '@nestjs/mapped-types';
import { CreateNewspostDto } from './create-newspost.dto';

export class UpdateNewspostDto extends PartialType(CreateNewspostDto) {}
