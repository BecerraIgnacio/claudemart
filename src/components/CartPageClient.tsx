"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import type { Plugin } from "@/types/catalog";
import CartButton from "@/components/CartButton";
import ScriptGenerator from "@/components/ScriptGenerator";

export default function CartPageClient({ plugins }: { plugins: Plugin[] }) {
  const { items, clearCart, count } = useCart();

  const cartPlugins = plugins.filter((p) => items.includes(p.name));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Cart</h1>
          <p className="mt-1 text-sm text-gray-500" role="status">
            {count} plugin{count !== 1 && "s"} selected
          </p>
        </div>
        {count > 0 && (
          <button
            onClick={clearCart}
            aria-label="Remove all plugins from cart"
            className="self-start rounded-md bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors duration-150 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Clear cart
          </button>
        )}
      </div>

      {count === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 py-12 text-center" role="status">
          <svg
            className="mx-auto mb-3 h-10 w-10 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
            />
          </svg>
          <p className="text-gray-500">Your cart is empty.</p>
          <Link
            href="/"
            className="mt-2 inline-block text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Browse plugins
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {cartPlugins.map((plugin) => (
              <div
                key={plugin.name}
                className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <Link
                    href={`/plugin/${plugin.name}`}
                    className="font-medium text-gray-900 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {plugin.name}
                  </Link>
                  <p className="truncate text-sm text-gray-500">{plugin.description}</p>
                </div>
                <CartButton pluginName={plugin.name} />
              </div>
            ))}
          </div>

          <ScriptGenerator pluginNames={items} />
        </>
      )}
    </div>
  );
}
