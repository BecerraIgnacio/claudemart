import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Search } from "lucide-react"
import { EmptyState } from "../empty-state"

describe("EmptyState", () => {
  it("renders title", () => {
    render(<EmptyState title="No results" />)

    expect(screen.getByText("No results")).toBeInTheDocument()
  })

  it("renders description when provided", () => {
    render(
      <EmptyState
        title="No results"
        description="Try adjusting your search"
      />
    )

    expect(screen.getByText("Try adjusting your search")).toBeInTheDocument()
  })

  it("renders action slot", () => {
    render(
      <EmptyState
        title="No items"
        action={<button>Create one</button>}
      />
    )

    expect(screen.getByText("Create one")).toBeInTheDocument()
  })

  it("renders icon when provided", () => {
    const { container } = render(
      <EmptyState title="No results" icon={Search} />
    )

    expect(container.querySelector("svg")).toBeInTheDocument()
  })

  it("applies custom className", () => {
    const { container } = render(
      <EmptyState title="Empty" className="min-h-96" />
    )

    const el = container.firstChild as HTMLElement
    expect(el.className).toContain("min-h-96")
  })
})
