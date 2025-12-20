class AudioEngineError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = "AudioEngineError";
  }
}

export { AudioEngineError };
