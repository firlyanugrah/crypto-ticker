import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

@Injectable()
export class TimescaleService implements OnModuleInit, OnModuleDestroy {
  constructor(private readonly config: ConfigService) {}

  private pool!: Pool;

  onModuleInit() {
    this.pool = new Pool({
      host: this.config.get<string>('TIMESCALE_HOST'),
      port: this.config.get<number>('TIMESCALE_PORT'),
      database: this.config.get<string>('TIMESCALE_DB'),
      user: this.config.get<string>('TIMESCALE_USER'),
      password: this.config.get<string>('TIMESCALE_PASSWORD'),
    });
  }

  async savePrice(symbol: string, price: number) {
    await this.pool.query(
      `INSERT INTO price_history (time, symbol, price)
       VALUES (NOW(), $1, $2)`,
      [symbol, price],
    );
  }

  async getHistory(symbol: string) {
    const result = await this.pool.query(
      `SELECT time_bucket('1 minute', time) AS time, avg(price) AS price
       FROM prices
       WHERE symbol = $1
       GROUP BY time
       ORDER BY time`,
      [symbol],
    );

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return result.rows;
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
