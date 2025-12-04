import { Module } from '@nestjs/common';
import { TablesModule } from './tables/tables.module';
import { TypeormModule } from './type-orm.module';

@Module({
  imports: [TablesModule, TypeormModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
