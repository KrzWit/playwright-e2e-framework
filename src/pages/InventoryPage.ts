import { type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';

  readonly title: Locator = this.byTestId('title');
  readonly items: Locator = this.byTestId('inventory-item');
  readonly itemNames: Locator = this.byTestId('inventory-item-name');
  readonly itemPrices: Locator = this.byTestId('inventory-item-price');
  readonly sortSelect: Locator = this.byTestId('product-sort-container');
  readonly cartBadge: Locator = this.byTestId('shopping-cart-badge');
  readonly cartLink: Locator = this.byTestId('shopping-cart-link');

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async addToCart(name: string): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }

  async prices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  async names(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async expectCartCount(count: number): Promise<void> {
    if (count === 0) await expect(this.cartBadge).toBeHidden();
    else await expect(this.cartBadge).toHaveText(String(count));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
