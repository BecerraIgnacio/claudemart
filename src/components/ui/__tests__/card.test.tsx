import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../card"

describe("Card", () => {
  it("renders card with subcomponents", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
          <CardDescription>Test Description</CardDescription>
        </CardHeader>
        <CardContent>Card body</CardContent>
        <CardFooter>Footer content</CardFooter>
      </Card>
    )

    expect(screen.getByText("Test Title")).toBeInTheDocument()
    expect(screen.getByText("Test Description")).toBeInTheDocument()
    expect(screen.getByText("Card body")).toBeInTheDocument()
    expect(screen.getByText("Footer content")).toBeInTheDocument()
  })

  it("applies data-slot attributes", () => {
    render(
      <Card data-testid="card">
        <CardContent data-testid="content">Content</CardContent>
      </Card>
    )

    expect(screen.getByTestId("card")).toHaveAttribute("data-slot", "card")
    expect(screen.getByTestId("content")).toHaveAttribute(
      "data-slot",
      "card-content"
    )
  })
})
