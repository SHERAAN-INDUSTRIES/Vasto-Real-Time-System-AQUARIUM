// src/redis/redis.module.ts
import { Module, Global } from '@nestjs/common';
import { RedisProvider } from './Redis.service.js';

@Global()
@Module({
  providers:[RedisProvider],
  exports:[RedisProvider]
})
export class RedisModule {}
