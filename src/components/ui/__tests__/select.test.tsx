import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { SimpleSelect } from "../select"

describe("SimpleSelect", () => {
  const options = [
    { value: "agent", label: "Agent" },
    { value: "skill", label: "Skill" },
  ]

  it("renders label when provided", () => {
    render(
      <SimpleSelect label="Type" id="type" options={options} />
    )

    expect(screen.getByText("Type")).toBeInTheDocument()
  })

  it("renders trigger with placeholder", () => {
    render(
      <SimpleSelect
        placeholder="Select type..."
        options={options}
      />
    )

    expect(screen.getByText("Select type...")).toBeInTheDocument()
  })

  it("shows error text", () => {
    render(
      <SimpleSelect
        id="type"
        options={options}
        error="Required"
      />
    )

    expect(screen.getByText("Required")).toBeInTheDocument()
  })
})
