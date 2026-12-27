import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

const NativeRequest = globalThis.Request;

globalThis.Request = class extends NativeRequest {
  constructor(input, init) {
    super(new URL(input, window.location.origin), init);
  }
};

HTMLDialogElement.prototype.showModal = function showModal() {
  this.open = true;
};

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});
