import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get('/status')
  checkHealth() {
    return { status: 'OK' };
  }

  @Get('/version')
  getVersion() {
    return { version: '1.0.0' };
  }
}
