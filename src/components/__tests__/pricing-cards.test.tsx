import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { PricingCards } from "../pricing-cards"

const mockUseUser = vi.fn()
const mockUsePro = vi.fn()
const fetchMock = vi.fn()
const refreshMock = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: refreshMock,
  }),
}))

vi.mock("@/lib/hooks/use-user", () => ({
  useUser: () => mockUseUser(),
}))

vi.mock("@/lib/hooks/use-pro", () => ({
  usePro: () => mockUsePro(),
}))

describe("PricingCards", () => {
  beforeEach(() => {
    mockUseUser.mockReturnValue({
      user: { id: "user-1" },
      authUser: { id: "user-1" },
      isAuthenticated: true,
      loading: false,
      error: null,
    })
    mockUsePro.mockReturnValue({
      isPro: false,
      loading: false,
      error: null,
    })
    fetchMock.mockReset()
    vi.stubGlobal("fetch", fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    refreshMock.mockReset()
  })

  it("renders the monthly pricing state with the redeem code placeholder", () => {
    render(<PricingCards />)

    expect(screen.getByText("$4.99", { exact: false })).toBeInTheDocument()
    expect(screen.getAllByText("/month").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: "Start 7-Day Free Trial" })).toBeInTheDocument()
    expect(screen.getByLabelText("Redeem code")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled()
  })

  it("switches to yearly pricing", async () => {
    const user = userEvent.setup()

    render(<PricingCards />)
    await user.click(screen.getByRole("button", { name: /yearly/i }))

    expect(screen.getByText("$49.99", { exact: false })).toBeInTheDocument()
    expect(screen.getByText("/year")).toBeInTheDocument()
    expect(screen.getAllByText("2 months free").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: /yearly/i })).toHaveAttribute("aria-pressed", "true")
  })

  it("posts the selected yearly plan to checkout", async () => {
    const user = userEvent.setup()

    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({}),
    })

    render(<PricingCards />)
    await user.click(screen.getByRole("button", { name: /yearly/i }))
    await user.click(screen.getByRole("button", { name: "Start 7-Day Free Trial" }))

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/lemonsqueezy/checkout",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({ plan: "yearly" }),
        })
      )
    )
  })

  it("shows the billing portal action for pro users", () => {
    mockUsePro.mockReturnValue({
      isPro: true,
      source: "subscription",
      hasBillingPortal: true,
      promoCode: null,
      currentPeriodEnd: "2099-12-31T00:00:00.000Z",
      loading: false,
      error: null,
    })

    render(<PricingCards />)

    expect(screen.getByRole("button", { name: "Manage subscription" })).toBeInTheDocument()
  })

  it("shows checkout for authenticated users even if profile data is unavailable", () => {
    mockUseUser.mockReturnValue({
      user: null,
      authUser: { id: "user-1" },
      isAuthenticated: true,
      loading: false,
      error: "Profile lookup failed",
    })

    render(<PricingCards />)

    expect(screen.getByRole("button", { name: "Start 7-Day Free Trial" })).toBeInTheDocument()
  })

  it("redeems a promo code", async () => {
    const user = userEvent.setup()

    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ code: "TEQUIEROCLAUDITO" }),
    })

    render(<PricingCards />)

    await user.type(screen.getByLabelText("Redeem code"), "tequieroclaudito")
    await user.click(screen.getByRole("button", { name: "Apply" }))

    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/promo/redeem",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({ code: "TEQUIEROCLAUDITO" }),
        })
      )
    )

    expect(refreshMock).toHaveBeenCalled()
  })
})
