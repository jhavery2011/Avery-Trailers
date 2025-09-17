declare global {
  interface Turnstile {
    reset: (id: string) => void;
    // add other methods you use if any
  }

  interface Window {
    turnstile: Turnstile;
  }
}

export {};
