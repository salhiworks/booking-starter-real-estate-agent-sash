import { plainText } from './text';

/** A headline's sentences, so each can start on its own line: "Look out. Then talk." → ["Look out.", "Then talk."]. */
export function sentences(text: string): string[] {
  const parts = text.match(/[^.!?]+(?:[.!?]+[*”"’')]*|$)/g);
  return (parts ?? [text]).map((s) => s.trim()).filter(Boolean);
}

/** True when a headline is too long for the largest size. */
export const isLong = (text: string, over: number) => plainText(text).length > over;
