/**
 * The MacPorts build does not ship tldraw: its licence forbids production use
 * without a key. Existing boards still render, as static pictures drawn by
 * tldraw-markdown.ts; there is no board editor.
 */
import type { BoardThemeTokens } from './tldraw-board';
import { renderTldrawSnapshotSvg } from './tldraw-markdown';

export const WHITEBOARD_EDITING: boolean = false;

export type { BoardThemeTokens };

export interface MountBoardOptions {
  snapshot: string;
  theme: BoardThemeTokens;
  onSnapshotChange: (snapshotJson: string) => void;
}

export interface BoardHandle {
  getSnapshotString(): string;
  destroy(): void;
}

export async function mountBoard(
  _surface: HTMLElement,
  _options: MountBoardOptions,
): Promise<BoardHandle> {
  throw new Error('Whiteboard editing is not included in this build');
}

export async function boardToSvg(
  snapshot: string,
  _theme: BoardThemeTokens,
): Promise<string | null> {
  return renderTldrawSnapshotSvg((snapshot || '').trim());
}
