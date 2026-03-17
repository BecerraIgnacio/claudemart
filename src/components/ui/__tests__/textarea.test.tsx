import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { TextareaField } from "../textarea"

describe("TextareaField", () => {
  it("renders label when provided", () => {
    render(<TextareaField label="Description" id="desc" />)

    expect(screen.getByText("Description")).toBeInTheDocument()
    expect(screen.getByLabelText("Description")).toBeInTheDocument()
  })

  it("shows error text and sets aria-invalid", () => {
    render(
      <TextareaField label="Bio" id="bio" error="Too short" />
    )

    expect(screen.getByText("Too short")).toBeInTheDocument()
    expect(screen.getByLabelText("Bio")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })

  it("sets aria-describedby when error is present", () => {
    render(<TextareaField id="bio" error="Required" />)

    const textarea = screen.getByRole("textbox")
    expect(textarea).toHaveAttribute("aria-describedby", "bio-error")
  })

  it("renders without label or error", () => {
    render(<TextareaField id="plain" placeholder="Write here" />)

    expect(screen.getByPlaceholderText("Write here")).toBeInTheDocument()
  })
})
