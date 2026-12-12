import { faker } from '@faker-js/faker';
import type { Booking } from '@api/schemas/booking.schema';
import type { Customer } from '@pages/CheckoutPage';

const day = (offset: number): string => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};

/** Fresh, unique data per test: no shared state, safe to run in parallel. */
export const buildBooking = (overrides: Partial<Booking> = {}): Booking => {
  const nights = faker.number.int({ min: 1, max: 14 });
  const start = faker.number.int({ min: 1, max: 60 });
  return {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 50, max: 2000 }),
    depositpaid: faker.datatype.boolean(),
    bookingdates: { checkin: day(start), checkout: day(start + nights) },
    additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Late checkout', 'Parking']),
    ...overrides,
  };
};

export const buildCustomer = (): Customer => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode(),
});
