import { test, expect } from '@fixtures';
import { buildBooking } from '@data/factories';

test.describe('Booking API', () => {
  test('creates a booking and reads it back @smoke', async ({ bookingApi }) => {
    const payload = buildBooking();
    const { bookingid, booking } = await bookingApi.create(payload);

    expect(booking).toEqual(payload);
    expect(await bookingApi.get(bookingid)).toEqual(payload);
  });

  test('updates a booking with a valid token', async ({ authedBookingApi }) => {
    const { bookingid } = await authedBookingApi.create(buildBooking());
    const changed = buildBooking({ firstname: 'Updated', depositpaid: true });

    expect(await authedBookingApi.update(bookingid, changed)).toEqual(changed);
  });

  test('deletes a booking, which then returns 404', async ({ authedBookingApi }) => {
    const { bookingid } = await authedBookingApi.create(buildBooking());

    const del = await authedBookingApi.deleteRaw(bookingid);
    expect(del.status()).toBe(201); // Restful Booker's documented (odd) success code
    expect((await authedBookingApi.getRaw(bookingid)).status()).toBe(404);
  });

  test('refuses to delete without a token', async ({ bookingApi }) => {
    const { bookingid } = await bookingApi.create(buildBooking());
    expect((await bookingApi.deleteRaw(bookingid, false)).status()).toBe(403);
  });

  test('returns 404 for an unknown booking', async ({ bookingApi }) => {
    expect((await bookingApi.getRaw(999_999_999)).status()).toBe(404);
  });
});
