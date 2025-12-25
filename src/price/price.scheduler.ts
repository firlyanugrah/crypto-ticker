import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PriceService } from './price.service';
import { TimescaleService } from 'src/infra/timescale/timescale.service';
import { RedisService } from 'src/infra/redis/redis.service';

@Injectable()
export class PriceScheduler {
  constructor(
    private readonly priceService: PriceService,
    private readonly timescale: TimescaleService,
    private readonly redis: RedisService,
  ) {}

  @Cron('*/10 * * * * *')
  async handleCron() {
    const price = await this.priceService.fetchBTCPrice();

    await this.timescale.savePrice('BTC_USD', price);
    await this.redis.setLatestPrice('BTC_USD', price);
  }
}
