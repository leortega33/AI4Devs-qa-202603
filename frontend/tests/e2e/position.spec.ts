import { test, expect } from './fixtures/position.fixture';
import {
  STAGE_NAMES,
  POSITION_ID,
  POSITION_TITLE,
  CANDIDATES_BY_STAGE,
  API_BASE_URL,
} from './data/position.data';

/**
 * Suite E2E: Gestión de Posiciones — Tablero Kanban
 *
 * Valida la interfaz de seguimiento de candidatos por posición:
 * - Carga correcta del título, columnas de fases y tarjetas
 * - Drag & drop para cambio de fase con validación de API
 *
 * Estrategia:
 * - API mockeada vía Playwright route interception (sin backend)
 * - Page Object Model para encapsular selectores e interacciones
 * - Cada test es independiente y determinista
 */

test.describe('Proceso de Contratación — Tablero Kanban', () => {

  // ═══════════════════════════════════════════════════════════════
  // Escenario 1: Carga de la página de Position
  // ═══════════════════════════════════════════════════════════════

  test.describe('Cuando el reclutador accede al tablero de una posición', () => {

    test('entonces se muestra el título de la posición', async ({
      kanbanPage,
      mockPositionAPIs,
    }) => {
      await kanbanPage.navigate(POSITION_ID);
      await kanbanPage.waitForPageLoad();

      await expect(kanbanPage.positionTitle).toHaveText(POSITION_TITLE);
    });

    test('entonces se muestran todas las columnas de fases del proceso', async ({
      kanbanPage,
      mockPositionAPIs,
    }) => {
      await kanbanPage.navigate(POSITION_ID);
      await kanbanPage.waitForPageLoad();

      for (const stageName of STAGE_NAMES) {
        await expect(
          kanbanPage.getStageColumnHeader(stageName),
        ).toBeVisible();
      }

      const headerCount = await kanbanPage.getAllStageHeaders().count();
      expect(headerCount).toBe(STAGE_NAMES.length);
    });

    test('entonces cada candidato aparece en la columna de su fase actual', async ({
      kanbanPage,
      mockPositionAPIs,
    }) => {
      await kanbanPage.navigate(POSITION_ID);
      await kanbanPage.waitForPageLoad();

      for (const [stageName, candidates] of Object.entries(CANDIDATES_BY_STAGE)) {
        const cardsInStage = kanbanPage.getCandidatesInStage(stageName);
        await expect(cardsInStage).toHaveCount(candidates.length);

        for (const candidateName of candidates) {
          await expect(
            kanbanPage.getCandidateInStage(candidateName, stageName),
          ).toBeVisible();
        }
      }
    });

    test('entonces las fases sin candidatos se muestran vacías', async ({
      kanbanPage,
      mockPositionAPIs,
    }) => {
      await kanbanPage.navigate(POSITION_ID);
      await kanbanPage.waitForPageLoad();

      const managerCandidates = kanbanPage.getCandidatesInStage('Manager Interview');
      await expect(managerCandidates).toHaveCount(0);
    });
  });

  // ═══════════════════════════════════════════════════════════════
  // Escenario 2: Cambio de fase de un candidato (Drag & Drop)
  // ═══════════════════════════════════════════════════════════════

  test.describe('Cuando el reclutador mueve un candidato a otra fase', () => {

    test('entonces se dispara la actualización al backend con los datos correctos', async ({
      kanbanPage,
      mockPositionAPIs,
      page,
    }) => {
      await kanbanPage.navigate(POSITION_ID);
      await kanbanPage.waitForPageLoad();

      await expect(
        kanbanPage.getCandidateInStage('Carlos García', 'Initial Screening'),
      ).toBeVisible();

      const putRequestPromise = page.waitForRequest((request) =>
        request.method() === 'PUT' &&
        request.url().includes(`${API_BASE_URL}/candidates/`),
      );

      await kanbanPage.dragCandidateToStage(
        'Carlos García',
        'Technical Interview',
      );

      const putRequest = await putRequestPromise;
      const requestBody = JSON.parse(putRequest.postData() || '{}');

      expect(putRequest.url()).toContain('/candidates/3');

      expect(requestBody).toHaveProperty('applicationId');
      expect(requestBody).toHaveProperty('currentInterviewStep');
      expect(typeof requestBody.applicationId).toBe('number');
      expect(typeof requestBody.currentInterviewStep).toBe('number');

      const response = await putRequest.response();
      expect(response?.status()).toBe(200);
    });

    test('entonces la tarjeta del candidato permanece visible tras el movimiento', async ({
      kanbanPage,
      mockPositionAPIs,
    }) => {
      await kanbanPage.navigate(POSITION_ID);
      await kanbanPage.waitForPageLoad();

      await kanbanPage.dragCandidateToStage(
        'Carlos García',
        'Technical Interview',
      );

      await expect(
        kanbanPage.getCandidateCard('Carlos García'),
      ).toBeVisible();
    });
  });
});
