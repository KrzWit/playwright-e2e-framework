import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Covers cart → customer info → overview → complete. */
export class CheckoutPage extends BasePage {
  protected readonly path = '/cart.html';

  readonly cartItems: Locator = this.byTestId('inventory-item');
  readonly checkoutButton: Locator = this.byTestId('checkout');
  readonly firstName: Locator = this.byTestId('firstName');
  readonly lastName: Locator = this.byTestId('lastName');
  readonly postalCode: Locator = this.byTestId('postalCode');
  readonly continueButton: Locator = this.byTestId('continue');
  readonly finishButton: Locator = this.byTestId('finish');
  readonly subtotal: Locator = this.byTestId('subtotal-label');
  readonly completeHeader: Locator = this.byTestId('complete-header');
  readonly error: Locator = this.byTestId('error');

  async fillCustomer(customer: Customer): Promise<void> {
    await this.checkoutButton.click();
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
