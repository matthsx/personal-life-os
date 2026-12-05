export type IdGenerator = () => string;

/** UUID v4. Falha alto se o runtime não tiver Web Crypto (nunca cai para aleatório fraco). */
export const generateId: IdGenerator = () => {
  const webCrypto = globalThis.crypto;
  if (typeof webCrypto?.randomUUID !== 'function') {
    throw new Error('Web Crypto indisponível: não é possível gerar UUID.');
  }
  return webCrypto.randomUUID();
};
