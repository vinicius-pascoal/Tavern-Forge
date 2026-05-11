import { Injectable } from '@nestjs/common';
import { APP_NAME, DEFAULT_API_PORT, type ApiHealth } from '@tavern-forge/shared';

@Injectable()
export class AppService {
  getHealth(): ApiHealth {
    return {
      name: APP_NAME,
      status: 'ok',
      port: Number(process.env.PORT ?? DEFAULT_API_PORT)
    };
  }
}
