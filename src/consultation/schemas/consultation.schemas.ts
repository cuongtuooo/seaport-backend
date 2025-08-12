import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';

export type ConsultationDocument = HydratedDocument<Consultation>;

@Schema({ timestamps: true })
export class Consultation {
    @Prop()
    name: string;

    @Prop()
    phone: string;

    @Prop()
    company: string;

    @Prop()
    inbox: string;

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;

    @Prop()
    isDeleted: Date;

    @Prop()
    deletedAt: Date;
}

export const ConsultationSchema = SchemaFactory.createForClass(Consultation);
