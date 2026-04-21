"use client";

import { useCart } from "@/hooks/useCart";

export default function CartButton({
  pluginName,
  size = "sm",
}: {
  pluginName: string;
  size?: "sm" | "md";
}) {
  const { toggleCart, isInCart } = useCart();
  const inCart = isInCart(pluginName);

  const sizeClasses =
    size === "md" ? "px-4 py-2 text-sm" : "px-2.5 py-1 text-xs";

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleCart(pluginName);
      }}
      aria-label={inCart ? `Remove ${pluginName} from cart` : `Add ${pluginName} to cart`}
      className={`rounded-md font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${sizeClasses} ${
        inCart
          ? "bg-red-900/30 text-red-400 hover:bg-red-900/50"
          : "bg-blue-900/30 text-blue-400 hover:bg-blue-900/50"
      }`}
    >
      {inCart ? "Remove" : "Add to cart"}
    </button>
  );
}
