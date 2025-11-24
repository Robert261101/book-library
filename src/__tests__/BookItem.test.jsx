import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BookItem } from "../components/BookItem";

describe("BookItem", () => {
  it("toggles description visibility when button is clicked", () => {
    render(
      <BookItem
        title="Test Book"
        description="This is the test description."
        imageUrl=""
      />
    );

    const description = screen.getByText("This is the test description.");
    expect(description).toBeInTheDocument();

    const toggleButton = screen.getByRole("button", { name: /hide description/i });

    fireEvent.click(toggleButton);
    expect(screen.queryByText("This is the test description.")).not.toBeInTheDocument();

    const showButton = screen.getByRole("button", { name: /show description/i });
    fireEvent.click(showButton);
    expect(screen.getByText("This is the test description.")).toBeInTheDocument();
  });
});
