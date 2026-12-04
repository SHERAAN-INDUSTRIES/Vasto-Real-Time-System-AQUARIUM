import { Module } from '@nestjs/common';
import { Auth } from './Auth/Auth.module.js';

@Module({
  imports: [Auth],
})
export class AppModule {}
