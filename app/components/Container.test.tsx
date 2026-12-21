import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Container from "./Container";

describe("Container", () => {
  it("affiche le contenu qu'on lui donne", () => {
    render(
      <Container>
        <p>Contenu de la section</p>
      </Container>,
    );

    expect(screen.getByText("Contenu de la section")).toBeInTheDocument();
  });
});
