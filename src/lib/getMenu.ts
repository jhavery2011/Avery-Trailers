import { getContentful } from "./contentful/getContentful";
import { Dealer } from "./contentful/types/Dealer";
import { ModelList } from "./contentful/types/Model";

export type NavLinkItem = {
  name: string;
  href: string;
  dropdown?: NavLinkItem[];
};

export async function getMenu(shortMenu = false): Promise<NavLinkItem[]> {
  const [models, dealers] = await Promise.all([
    getContentful<ModelList>("modelList"),
    getContentful<Dealer>("dealer"),
  ]);

  const modelLinks: NavLinkItem[] = models
    .flatMap((list) => list.models) // flatten all the Model[] arrays
    .map((model) => ({
      name: model.modelName,
      href: `/shop/models/${model.slug}`, // using slug for URL
    }));

  const dealerLinks: NavLinkItem[] = dealers.map((dealer) => ({
    name: dealer.dealerShortName as string,
    href: `/dealers/${dealer.slug}`,
  }));

  const navLinks: NavLinkItem[] = [
    { name: "Home", href: "/" },
    {
      name: "Dealers",
      href: "/dealers",
      dropdown: shortMenu ? undefined : dealerLinks, // remove dropdown for shortMenu
    },
    {
      name: "Info",
      href: "/about",
      dropdown: [{ name: "Avery Story", href: "/about" }],
    },
    {
      name: "Trailer Styles",
      href: "/shop/models",
      dropdown: shortMenu ? undefined : modelLinks, // remove dropdown for shortMenu
    },
    { name: "In-Stock", href: "/shop/stock" },
    { name: "Contact", href: "/contact" },
  ];

  return navLinks;
}
