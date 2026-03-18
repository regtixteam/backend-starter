import { Module, Global } from '@nestjs/common';
import Redis from 'ioredis';

@Global()
@Module({
  providers: [
    {
      provide: 'REDIS',
      useFactory: () => {
        const url = process.env.REDIS_URL;

        if (!url) {
          throw new Error('REDIS_URL is not defined');
        }

        return new Redis(url);
      },
    },
  ],
  exports: ['REDIS'],
})
export class RedisModule {}
