import { render } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Skeleton } from "../skeleton"

describe("Skeleton", () => {
  it("has animate-pulse class", () => {
    const { container } = render(<Skeleton />)

    const el = container.firstChild as HTMLElement
    expect(el.className).toContain("animate-pulse")
  })

  it("accepts custom className", () => {
    const { container } = render(<Skeleton className="h-10 w-40" />)

    const el = container.firstChild as HTMLElement
    expect(el.className).toContain("h-10")
    expect(el.className).toContain("w-40")
  })

  it("has data-slot attribute", () => {
    const { container } = render(<Skeleton />)

    const el = container.firstChild as HTMLElement
    expect(el).toHaveAttribute("data-slot", "skeleton")
  })
})
