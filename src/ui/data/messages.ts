import { DomainValidationError } from '../../domain/errors';

/** Validation messages are already written in plain Portuguese; anything else gets a calm fallback. */
export function toUserMessage(error: unknown): string {
  if (error instanceof DomainValidationError) return error.message;
  return 'Não deu certo agora. Você pode tentar de novo.';
}
