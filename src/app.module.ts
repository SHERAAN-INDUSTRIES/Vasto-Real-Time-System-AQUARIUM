import { Module } from '@nestjs/common';
import { Auth } from './Auth/Auth.module.js';
import { Messages } from './Messages/message.module.js';

@Module({
  imports: [Auth,Messages],
})
export class AppModule {}
