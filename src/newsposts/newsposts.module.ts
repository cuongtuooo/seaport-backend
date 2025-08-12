import { Module } from '@nestjs/common';
import { NewspostService } from './newsposts.service';
import { NewspostController } from './newsposts.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Newspost, NewspostSchema } from './schemas/newspost.schemas';
import { Menu, MenuSchema } from 'src/menu/schemas/menu.schemas';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Newspost.name, schema: NewspostSchema },
    { name: Menu.name, schema: MenuSchema}
  ])],
  controllers: [NewspostController],
  providers: [NewspostService]
})
export class NewspostsModule {}
