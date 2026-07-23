import { Locator, Page } from '@playwright/test';
import { performDragAndDrop } from '../helpers/drag-drop.helper';

/**
 * Page Object para el tablero Kanban de una posición (/positions/:id).
 * Encapsula la interacción con las columnas de fases y las tarjetas de candidatos.
 *
 * Selectores:
 *  - getByTestId: para elementos con data-testid explícito
 *  - getByRole / getByText: para contenido semántico accesible
 *  - Locator con filter: para composición de selectores
 */
export class PositionKanbanPage {
  readonly page: Page;
  readonly positionTitle: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.positionTitle = page.getByTestId('position-title');
    this.backButton = page.getByRole('button', { name: 'Volver a Posiciones' });
  }

  async navigate(positionId: number): Promise<void> {
    await this.page.goto(`/positions/${positionId}`);
  }

  async waitForPageLoad(): Promise<void> {
    await this.positionTitle.waitFor({ state: 'visible' });
  }

  /**
   * Localiza una columna de fase por su nombre de cabecera.
   * Usa data-testid con regex para encontrar todas las columnas,
   * luego filtra por el texto del header.
   */
  getStageColumn(stageName: string): Locator {
    return this.page
      .getByTestId(/^stage-column-/)
      .filter({ hasText: stageName });
  }

  getStageColumnHeader(stageName: string): Locator {
    return this.page.getByTestId(/^stage-header-/).filter({ hasText: stageName });
  }

  getAllStageHeaders(): Locator {
    return this.page.getByTestId(/^stage-header-/);
  }

  /**
   * Localiza la tarjeta de un candidato por nombre (visible en cualquier columna).
   */
  getCandidateCard(candidateName: string): Locator {
    return this.page
      .getByTestId(/^candidate-card-/)
      .filter({ hasText: candidateName });
  }

  /**
   * Localiza un candidato dentro de una columna específica.
   * Composición: columna filtrada → tarjeta filtrada.
   */
  getCandidateInStage(candidateName: string, stageName: string): Locator {
    return this.getStageColumn(stageName)
      .getByTestId(/^candidate-card-/)
      .filter({ hasText: candidateName });
  }

  getCandidatesInStage(stageName: string): Locator {
    return this.getStageColumn(stageName).getByTestId(/^candidate-card-/);
  }

  /**
   * Arrastra un candidato a otra columna de fase.
   * Utiliza el helper de drag-and-drop optimizado para react-beautiful-dnd.
   */
  async dragCandidateToStage(
    candidateName: string,
    targetStageName: string,
  ): Promise<void> {
    const candidateCard = this.getCandidateCard(candidateName);
    const targetColumnBody = this.getStageColumn(targetStageName)
      .locator('> .card > .card-body');
    await performDragAndDrop(this.page, candidateCard, targetColumnBody);
  }
}
