import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { RedisModule } from 'src/infra/redis/redis.module';
import { PriceScheduler } from './price.scheduler';
import { PriceService } from './price.service';
import { TimescaleService } from 'src/infra/timescale/timescale.service';

@Module({
  imports: [HttpModule, RedisModule],
  providers: [PriceService, PriceScheduler, TimescaleService],
})
export class PriceModule {}
