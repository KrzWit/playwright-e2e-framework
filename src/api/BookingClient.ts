import { type APIRequestContext, type APIResponse, expect } from '@playwright/test';
import { type ZodType } from 'zod';
import {
  AuthResponseSchema,
  type Booking,
  BookingSchema,
  type CreatedBooking,
  CreatedBookingSchema,
} from './schemas/booking.schema';

/**
 * Thin typed wrapper over the Restful Booker API.
 * Every successful response is validated against a Zod schema,
 * so contract changes fail loudly instead of passing silently.
 */
export class BookingClient {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  async authenticate(username: string, password: string): Promise<string> {
    const res = await this.request.post('/auth', { data: { username, password } });
    this.token = (await this.parse(res, AuthResponseSchema)).token;
    return this.token;
  }

  async create(booking: Booking): Promise<CreatedBooking> {
    const res = await this.request.post('/booking', { data: booking });
    return this.parse(res, CreatedBookingSchema);
  }

  async get(id: number): Promise<Booking> {
    return this.parse(await this.getRaw(id), BookingSchema);
  }

  getRaw(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  async update(id: number, booking: Booking): Promise<Booking> {
    const res = await this.request.put(`/booking/${id}`, {
      data: booking,
      headers: this.authHeaders(),
    });
    return this.parse(res, BookingSchema);
  }

  deleteRaw(id: number, authenticated = true): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, {
      headers: authenticated ? this.authHeaders() : {},
    });
  }

  private authHeaders(): Record<string, string> {
    if (!this.token) throw new Error('Call authenticate() before a protected request');
    return { Cookie: `token=${this.token}` };
  }

  private async parse<T>(res: APIResponse, schema: ZodType<T>): Promise<T> {
    expect(res, `${res.url()} → ${res.status()}`).toBeOK();
    return schema.parse(await res.json());
  }
}
