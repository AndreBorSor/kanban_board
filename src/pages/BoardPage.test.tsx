import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { BoardPage } from "./BoardPage";

test("renders columns", () => {
  render(
    <BrowserRouter>
      <BoardPage />
    </BrowserRouter>
  );

  expect(screen.getByText("Backlog")).toBeInTheDocument();
  expect(screen.getByText("Ready")).toBeInTheDocument();
  expect(screen.getByText("In Progress")).toBeInTheDocument();
  expect(screen.getByText("Finished")).toBeInTheDocument();
});
