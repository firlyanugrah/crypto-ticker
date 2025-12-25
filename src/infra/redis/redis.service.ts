import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  constructor(private readonly config: ConfigService) {}

  private client!: Redis;

  onModuleInit() {
    this.client = new Redis({
      host: this.config.get<string>('REDIS_HOST'),
      port: this.config.get<number>('REDIS_PORT'),
      username: this.config.get<string>('REDIS_USERNAME'),
      password: this.config.get<string>('REDIS_PASSWORD'),
    });
  }

  async setLatestPrice(symbol: string, price: number): Promise<void> {
    await this.client.set(symbol, price.toString());
  }

  async getLatestPrice(symbol: string): Promise<number | null> {
    const value = await this.client.get(symbol);
    return value ? Number(value) : null;
  }

  async onModuleDestroy() {
    await this.client.quit();
  }
}
