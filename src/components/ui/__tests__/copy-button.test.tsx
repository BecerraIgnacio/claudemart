import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi, beforeEach } from "vitest"
import { CopyButton } from "../copy-button"

describe("CopyButton", () => {
  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      writable: true,
      configurable: true,
    })
  })

  it("renders with copy aria-label", () => {
    render(<CopyButton value="test" />)
    expect(screen.getByLabelText("Copy to clipboard")).toBeInTheDocument()
  })

  it("changes aria-label to Copied after click", async () => {
    const user = userEvent.setup()
    render(<CopyButton value="test" />)

    await user.click(screen.getByLabelText("Copy to clipboard"))

    await waitFor(() => {
      expect(screen.getByLabelText("Copied")).toBeInTheDocument()
    })
  })

  it("resets aria-label after 2 seconds", async () => {
    const user = userEvent.setup()
    render(<CopyButton value="test" />)

    await user.click(screen.getByLabelText("Copy to clipboard"))

    await waitFor(() => {
      expect(screen.getByLabelText("Copied")).toBeInTheDocument()
    })

    await waitFor(
      () => {
        expect(screen.getByLabelText("Copy to clipboard")).toBeInTheDocument()
      },
      { timeout: 3000 }
    )
  })
})
