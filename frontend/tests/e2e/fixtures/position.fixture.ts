import { test as base, Page } from '@playwright/test';
import { PositionKanbanPage } from '../pages/position-kanban.page';
import { PositionsPage } from '../pages/positions.page';
import {
  API_BASE_URL,
  MOCK_CANDIDATES,
  MOCK_INTERVIEW_FLOW,
  MOCK_POSITIONS,
  MOCK_UPDATE_RESPONSE,
  POSITION_ID,
} from '../data/position.data';

/**
 * Tipos para las fixtures personalizadas de Position.
 */
type PositionFixtures = {
  positionsPage: PositionsPage;
  kanbanPage: PositionKanbanPage;
  mockPositionAPIs: void;
};

/**
 * Configura la interceptación de todas las rutas API necesarias
 * para las pruebas de Position sin dependencia del backend.
 */
async function setupAPIMocks(page: Page): Promise<void> {
  await page.route(`${API_BASE_URL}/positions`, (route) => {
    if (route.request().method() === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(MOCK_POSITIONS),
      });
    }
    return route.continue();
  });

  await page.route(
    `${API_BASE_URL}/positions/${POSITION_ID}/interviewFlow`,
    (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(MOCK_INTERVIEW_FLOW),
      }),
  );

  await page.route(
    `${API_BASE_URL}/positions/${POSITION_ID}/candidates`,
    (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(MOCK_CANDIDATES),
      }),
  );

  await page.route(`${API_BASE_URL}/candidates/*`, (route) => {
    if (route.request().method() === 'PUT') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(MOCK_UPDATE_RESPONSE),
      });
    }
    return route.continue();
  });
}

/**
 * Extensión de test de Playwright con fixtures específicas de Position.
 *
 * - positionsPage: Page Object para /positions
 * - kanbanPage: Page Object para /positions/:id (tablero Kanban)
 * - mockPositionAPIs: intercepta llamadas API (debe referenciarse para activarse)
 */
export const test = base.extend<PositionFixtures>({
  positionsPage: async ({ page }, use) => {
    await use(new PositionsPage(page));
  },

  kanbanPage: async ({ page }, use) => {
    await use(new PositionKanbanPage(page));
  },

  mockPositionAPIs: [
    async ({ page }, use) => {
      await setupAPIMocks(page);
      await use();
    },
    { auto: false },
  ],
});

export { expect } from '@playwright/test';
