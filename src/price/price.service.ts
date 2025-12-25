import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PriceService {
  constructor(private readonly http: HttpService) {}

  async fetchBTCPrice(
    ids: string = 'bitcoin',
    vs_currencies: string = 'usd',
  ): Promise<number> {
    const response = await firstValueFrom(
      this.http.get<Record<string, Record<string, number>>>(
        'https://api.coingecko.com/api/v3/simple/price',
        {
          params: {
            ids: ids,
            vs_currencies: vs_currencies,
          },
        },
      ),
    );

    return response.data[ids][vs_currencies];
  }
}
