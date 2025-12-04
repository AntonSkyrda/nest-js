import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTableDto } from './dto/create-table.dto';
import { TablesService } from './tables.service';
import { Table } from './enteties/table.entity';
import { UpdateTableDto } from './dto/update-table.dto';
import { ResponseTableDto } from './dto/response-table.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Tables')
@Controller('tables')
export class TablesController {
  constructor(private readonly tableService: TablesService) {}
  @ApiOperation({ summary: 'Create table' })
  @ApiResponse({ status: 201, type: ResponseTableDto })
  @Post()
  async create(@Body() createTableDto: CreateTableDto): Promise<Table> {
    return await this.tableService.create(createTableDto);
  }

  @ApiOperation({ summary: 'Get all tables' })
  @ApiResponse({ status: 201, type: ResponseTableDto })
  @Get()
  async findAll(): Promise<ResponseTableDto[]> {
    return this.tableService.findAll();
  }

  @ApiOperation({ summary: 'Get table by id' })
  @ApiResponse({ status: 200, type: ResponseTableDto })
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Table> {
    return this.tableService.findById(+id);
  }

  @ApiOperation({ summary: 'Update table by id' })
  @ApiResponse({ status: 200, type: ResponseTableDto })
  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTableDto: UpdateTableDto,
  ): Promise<Table> {
    return await this.tableService.update(+id, updateTableDto);
  }

  @ApiOperation({ summary: 'Delete table by id' })
  @ApiResponse({ status: 204 })
  @Delete(':id')
  async delete(@Param('id') id: number): Promise<void> {
    await this.tableService.delete(+id);
  }
}
