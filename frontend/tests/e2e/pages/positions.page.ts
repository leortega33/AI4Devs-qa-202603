import { Locator, Page } from '@playwright/test';

/**
 * Page Object para la lista de posiciones (/positions).
 * Responsabilidad única: interacción con el listado de posiciones.
 */
export class PositionsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly positionCards: Locator;
  readonly searchByTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Posiciones' });
    this.positionCards = page.locator('.card.shadow-sm');
    this.searchByTitle = page.getByPlaceholder('Buscar por título');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/positions');
  }

  getPositionCardByTitle(title: string): Locator {
    return this.positionCards.filter({ hasText: title });
  }

  getViewProcessButton(positionTitle: string): Locator {
    return this.getPositionCardByTitle(positionTitle).getByRole('button', {
      name: 'Ver proceso',
    });
  }

  async navigateToPositionProcess(positionTitle: string): Promise<void> {
    await this.getViewProcessButton(positionTitle).click();
  }
}
