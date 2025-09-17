import { getContentfulDealers } from "./contentful/getContentfulDealers";
import { getContentfulModels } from "./contentful/getContentfulModels";
import { getOptionsPages } from "./contentful/getOptionsPages";

export type NavLinkItem = {
  name: string;
  href: string;
  dropdown?: NavLinkItem[];
};

export async function getMenu(shortMenu = false): Promise<NavLinkItem[]> {
  const [models, dealers, modelOptionsPages] = await Promise.all([
    getContentfulModels(),
    getContentfulDealers(),
    getOptionsPages(),
  ]);

  const modelLinks: NavLinkItem[] = models.map((model) => ({
    name: model?.modelName as string,
    href: `/shop/models/${model?.modelId}`,
  }));

  const dealerLinks: NavLinkItem[] = dealers.map((dealer) => ({
    name: dealer.dealerShortName as string,
    href: `/dealers/${dealer.dealerId}`,
  }));

  // Only include model optoions pages if not shortMenu
  const modelOptionsLinks: NavLinkItem[] =
    !shortMenu && modelOptionsPages
      ? modelOptionsPages.map((optPage) => ({
          name: optPage.title as string,
          href: `/options/${optPage.slug}`,
        }))
      : [];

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
      dropdown: [
        { name: "Delivery", href: "/about/delivery" },
        { name: "Rent-to-Own", href: "/about/rent-to-own" },
        { name: "Avery Story", href: "/about" },
        ...modelOptionsLinks, // remove dropdown for shortMenu
      ],
    },
    {
      name: "Building Styles",
      href: "/shop/models",
      dropdown: shortMenu ? undefined : modelLinks, // remove dropdown for shortMenu
    },
    { name: "In-Stock", href: "/shop/stock" },
    { name: "Contact", href: "/contact" },
  ];

  return navLinks;
}
