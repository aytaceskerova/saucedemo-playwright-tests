import { Page, Locator } from '@playwright/test';

/**
 * Products page after successful login
 */
export class ProductsPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    // Using getByTestId because there are 2 elements with same ID (weird but true)
    // This avoids the strict mode violation
    this.inventoryContainer = page.getByTestId('inventory-container');
  }

  /**
   * Check if products container is visible
   */
  async isInventoryContainerVisible(): Promise<boolean> {
    return await this.inventoryContainer.isVisible();
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }
}

