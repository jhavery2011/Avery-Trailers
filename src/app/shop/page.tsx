import { redirect } from "next/navigation";

// Redirect now handled in the next.config.js
// This page.tsx is redundant

export default function ShopPage() {
  redirect("/shop/models");
}
