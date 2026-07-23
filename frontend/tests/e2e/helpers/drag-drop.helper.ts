import { Locator, Page } from '@playwright/test';

/**
 * Realiza drag-and-drop simulando eventos de ratón.
 * Optimizado para react-beautiful-dnd que requiere:
 * 1. mousedown en el origen
 * 2. movimiento inicial pequeño (>5px) para activar la detección de drag
 * 3. movimiento suave hasta el destino
 * 4. mouseup para completar el drop
 *
 * No utiliza waitForTimeout; la latencia se genera mediante steps en mouse.move.
 */
export async function performDragAndDrop(
  page: Page,
  source: Locator,
  target: Locator,
): Promise<void> {
  await source.scrollIntoViewIfNeeded();
  await target.scrollIntoViewIfNeeded();

  const sourceBox = await source.boundingBox();
  const targetBox = await target.boundingBox();

  if (!sourceBox || !targetBox) {
    throw new Error(
      'No se pudo resolver el bounding box del elemento origen o destino',
    );
  }

  const sourceCenter = {
    x: sourceBox.x + sourceBox.width / 2,
    y: sourceBox.y + sourceBox.height / 2,
  };

  const targetCenter = {
    x: targetBox.x + targetBox.width / 2,
    y: targetBox.y + targetBox.height / 2,
  };

  await page.mouse.move(sourceCenter.x, sourceCenter.y);
  await page.mouse.down();

  await page.mouse.move(sourceCenter.x + 10, sourceCenter.y, { steps: 5 });

  await page.mouse.move(targetCenter.x, targetCenter.y, { steps: 30 });

  await page.mouse.up();
}
