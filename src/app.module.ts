import { Module } from '@nestjs/common';
import { Auth } from './Auth/Auth.module.js';
import { WorkSpace } from './WorkSpace/workspace.module.js';

@Module({
  imports: [Auth,WorkSpace],
})
export class AppModule {}
