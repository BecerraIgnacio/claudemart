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
      className={`rounded-md font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${sizeClasses} ${
        inCart
          ? "bg-red-50 text-red-600 hover:bg-red-100"
          : "bg-blue-50 text-blue-600 hover:bg-blue-100"
      }`}
    >
      {inCart ? "Remove" : "Add to cart"}
    </button>
  );
}
