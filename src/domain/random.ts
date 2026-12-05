/** Fonte de aleatoriedade criptograficamente segura, injetada por quem conhece a plataforma. */
export interface RandomSource {
  /** UUID v4. */
  randomUUID(): string;
  randomBytes(byteCount: number): Uint8Array;
}
