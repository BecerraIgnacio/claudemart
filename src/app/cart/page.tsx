import { getPlugins } from "@/lib/catalog";
import CartPageClient from "@/components/CartPageClient";

export default function CartPage() {
  const plugins = getPlugins();
  return <CartPageClient plugins={plugins} />;
}
