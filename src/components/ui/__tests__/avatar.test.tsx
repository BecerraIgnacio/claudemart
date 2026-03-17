import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Avatar, AvatarFallback, AvatarWithFallback } from "../avatar"

describe("Avatar", () => {
  it("renders fallback content", () => {
    render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    )

    expect(screen.getByText("JD")).toBeInTheDocument()
  })

  it("applies size data attribute", () => {
    render(
      <Avatar size="lg" data-testid="avatar">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    )

    expect(screen.getByTestId("avatar")).toHaveAttribute("data-size", "lg")
  })
})

describe("AvatarWithFallback", () => {
  it("computes initials from name", () => {
    render(<AvatarWithFallback name="John Doe" />)

    expect(screen.getByText("JD")).toBeInTheDocument()
  })

  it("computes single initial from single name", () => {
    render(<AvatarWithFallback name="Alice" />)

    expect(screen.getByText("A")).toBeInTheDocument()
  })

  it("shows ? when no name provided", () => {
    render(<AvatarWithFallback />)

    expect(screen.getByText("?")).toBeInTheDocument()
  })
})
