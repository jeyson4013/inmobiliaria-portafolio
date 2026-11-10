import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

// Cada prueba empieza con la demo vacía (sin sesión ni datos guardados).
beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});
