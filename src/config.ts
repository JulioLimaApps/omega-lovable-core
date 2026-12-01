import { ConfigurationError } from "./errors.js";

export interface OmegaCoreConfig {
  /** Public identifier assigned by the provider, if and when issued. */
  clientId?: string;
  /** Exact registered redirect URI. Never construct this at runtime. */
  redirectUri?: string;
  /** Must remain false until the provider has enabled plan-usage permission. */
  planUsageEnabled: boolean;
}

export function validateConfig(input: OmegaCoreConfig): OmegaCoreConfig {
  if (input.clientId !== undefined && input.clientId.trim().length === 0) {
    throw new ConfigurationError("clientId, quando informado, não pode ser vazio.");
  }

  if (input.redirectUri !== undefined) {
    let parsed: URL;
    try {
      parsed = new URL(input.redirectUri);
    } catch {
      throw new ConfigurationError("redirectUri precisa ser uma URL absoluta válida.");
    }

    if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") {
      throw new ConfigurationError("redirectUri deve usar HTTPS (exceto localhost em desenvolvimento).");
    }
  }

  // This flag is a local safety gate, not proof of provider approval.
  if (input.planUsageEnabled && (!input.clientId || !input.redirectUri)) {
    throw new ConfigurationError("Uso do plano não pode ser habilitado sem clientId e redirectUri oficiais.");
  }

  return Object.freeze({ ...input });
}
