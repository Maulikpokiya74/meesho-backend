import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProductsService } from './products.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { UseInterceptors, UploadedFile } from '@nestjs/common';

@Controller('products')
@UseGuards(AuthGuard('jwt'))
export class ProductsController {
  constructor(private products: ProductsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  add(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { storeId: string; name: string; quantity: number; thresholdLow?: number; thresholdCritical?: number },
  ) {
    const image = file ? `/uploads/${file.filename}` : undefined;
    return this.products.addProduct(body.storeId, { ...body, image });
  }

  @Get()
  list(@Query('storeId') storeId: string) {
    return this.products.listProducts(storeId);
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.products.getOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() update: any) {
    return this.products.updateProduct(id, update);
  }

  @Post(':id/history')
  addHistory(@Param('id') id: string, @Body() body: { addedQuantity: number }) {
    return this.products.addHistory(id, body.addedQuantity);
  }

  @Post(':id/history/remove')
  removeHistory(@Param('id') id: string, @Body() body: { removedQuantity: number }) {
    return this.products.removeHistory(id, body.removedQuantity);
  }

  @Get(':id/history')
  history(
    @Param('id') id: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('type') type?: 'add' | 'remove'
  ) {
    return this.products.getHistory(id, from, to, type);
  }
}
