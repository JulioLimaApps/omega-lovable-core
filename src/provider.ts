import type { OmegaCoreConfig } from "./config.js";
import { UnsupportedIntegrationError } from "./errors.js";

export type AuthStatus =
  | { state: "signed_out" }
  | { state: "signed_in"; subject: string; displayName?: string };

export interface ChatGPTIntegrationProvider {
  readonly name: "chatgpt";
  getStatus(): Promise<AuthStatus>;
  signIn(): Promise<never>;
  signOut(): Promise<void>;
  /** Must only become available after explicit provider authorization. */
  requestPlanUsageConsent(): Promise<never>;
}

/**
 * Deliberately non-operational until official app credentials and the correct
 * Sign in with ChatGPT specification are supplied/approved for this client.
 */
export function createChatGPTProvider(
  _config: OmegaCoreConfig,
): ChatGPTIntegrationProvider {
  const blocked = (): never => {
    throw new UnsupportedIntegrationError(
      "Sign in with ChatGPT ainda não foi configurado com credenciais e fluxo oficiais aprovados para este aplicativo.",
    );
  };

  return Object.freeze({
    name: "chatgpt" as const,
    async getStatus(): Promise<AuthStatus> {
      return { state: "signed_out" };
    },
    async signIn(): Promise<never> {
      return blocked();
    },
    async signOut(): Promise<void> {
      // No local session exists in the scaffold.
    },
    async requestPlanUsageConsent(): Promise<never> {
      return blocked();
    },
  });
}
