import { describe, expect, it } from "vitest";
import { isGraphicsContextError } from "@/components/SafeModeErrorBoundary";

// Collège : « Error creating WebGL context. » s'explique à l'élève au lieu de rester un message technique.
describe("écran d'erreur : mémoire graphique", () => {
  it("reconnaît l'échec de création de la vue 3D, et rien d'autre", () => {
    expect(isGraphicsContextError(new Error("Error creating WebGL context."))).toBe(true);
    expect(isGraphicsContextError(new Error("Cannot read properties of undefined"))).toBe(false);
    expect(isGraphicsContextError(null)).toBe(false);
  });
});
