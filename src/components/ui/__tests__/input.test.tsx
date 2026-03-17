import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { InputField } from "../input"

describe("InputField", () => {
  it("renders label when provided", () => {
    render(<InputField label="Email" id="email" />)

    expect(screen.getByText("Email")).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
  })

  it("shows error text and sets aria-invalid", () => {
    render(<InputField label="Email" id="email" error="Required field" />)

    expect(screen.getByText("Required field")).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })

  it("sets aria-describedby when error is present", () => {
    render(<InputField id="email" error="Invalid" />)

    const input = screen.getByRole("textbox")
    expect(input).toHaveAttribute("aria-describedby", "email-error")
  })

  it("renders without label or error", () => {
    render(<InputField id="plain" placeholder="Type here" />)

    expect(screen.getByPlaceholderText("Type here")).toBeInTheDocument()
  })
})
