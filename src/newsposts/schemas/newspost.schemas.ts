import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Menu } from 'src/menu/schemas/menu.schemas';

export type NewspostDocument = HydratedDocument<Newspost>;

@Schema({ timestamps: true })
export class Newspost {
    @Prop()
    name: string;

    @Prop()
    mainText: string;

    @Prop()
    image:string

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Menu.name }) 
    menu: mongoose.Schema.Types.ObjectId;

    @Prop({ type: Object })
    createdBy: {
        _id: mongoose.Schema.Types.ObjectId,
        email: string
    };

    @Prop({ type: Object })
    updatedBy: {
        _id: mongoose.Schema.Types.ObjectId,
        email: string
    };

    @Prop({ type: Object })
    deletedBy: {
        _id: mongoose.Schema.Types.ObjectId,
        email: string
    };

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;

    @Prop()
    isDeleted: Date;

    @Prop()
    deletedAt: Date;
}

export const NewspostSchema = SchemaFactory.createForClass(Newspost);
