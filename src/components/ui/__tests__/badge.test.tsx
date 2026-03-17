import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Badge } from "../badge"

describe("Badge", () => {
  it("renders with default variant", () => {
    render(<Badge>Default</Badge>)

    const badge = screen.getByText("Default")
    expect(badge).toBeInTheDocument()
    expect(badge.className).toContain("bg-primary")
  })

  it("renders tag variant", () => {
    render(<Badge variant="tag">Tag</Badge>)

    const badge = screen.getByText("Tag")
    expect(badge.className).toContain("bg-muted")
    expect(badge.className).toContain("text-muted-foreground")
  })

  it("renders agent itemType with orange classes", () => {
    render(<Badge itemType="agent">Agent</Badge>)

    const badge = screen.getByText("Agent")
    expect(badge.className).toContain("bg-orange-500/15")
    expect(badge.className).toContain("text-orange-400")
  })

  it("renders skill itemType with blue classes", () => {
    render(<Badge itemType="skill">Skill</Badge>)

    const badge = screen.getByText("Skill")
    expect(badge.className).toContain("bg-blue-500/15")
    expect(badge.className).toContain("text-blue-400")
  })

  it("renders plugin itemType with purple classes", () => {
    render(<Badge itemType="plugin">Plugin</Badge>)

    const badge = screen.getByText("Plugin")
    expect(badge.className).toContain("bg-purple-500/15")
  })

  it("renders pack itemType with green classes", () => {
    render(<Badge itemType="pack">Pack</Badge>)

    const badge = screen.getByText("Pack")
    expect(badge.className).toContain("bg-green-500/15")
  })
})
