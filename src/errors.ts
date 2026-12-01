export class OmegaCoreError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "OmegaCoreError";
  }
}

export class ConfigurationError extends OmegaCoreError {
  constructor(message: string) {
    super(message, "CONFIGURATION_ERROR");
    this.name = "ConfigurationError";
  }
}

export class UnsupportedIntegrationError extends OmegaCoreError {
  constructor(message: string) {
    super(message, "UNSUPPORTED_INTEGRATION");
    this.name = "UnsupportedIntegrationError";
  }
}
