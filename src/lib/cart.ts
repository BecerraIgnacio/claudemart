const CART_KEY = "marketplace-cart";

export function getCart(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToCart(pluginName: string): string[] {
  const cart = getCart();
  if (!cart.includes(pluginName)) {
    cart.push(pluginName);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
  return cart;
}

export function removeFromCart(pluginName: string): string[] {
  const cart = getCart().filter((name) => name !== pluginName);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
}

export function clearCart(): void {
  localStorage.removeItem(CART_KEY);
}

export function isInCart(pluginName: string): boolean {
  return getCart().includes(pluginName);
}

export function generateScript(pluginNames: string[]): string {
  if (pluginNames.length === 0) return "";
  const lines = ["/plugin marketplace add wshobson/agents"];
  for (const name of pluginNames) {
    lines.push(`/plugin install ${name}@claude-code-workflows`);
  }
  return lines.join("\n");
}
