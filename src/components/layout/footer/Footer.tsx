import Link from "next/link";

import Container from "@/components/ui/Container";
import { getSingleContentful } from "@/lib/contentful/getContentful";
import { ContactData } from "@/lib/contentful/types/ContactData";
import { FooterType } from "@/lib/contentful/types/Footer";
import { getMenu } from "@/lib/getMenu";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { Mail, MapPin, PhoneIcon } from "lucide-react";
import Image from "next/image";

export default async function Footer() {
  // Fetch footer content and contact info in parallel
  const [footer, contact] = await Promise.all([
    getSingleContentful<FooterType>("footer"),
    getSingleContentful<ContactData>("contactUs"),
  ]);

  const navLinks = await getMenu(true); // shortMenu = true, truncate the menu for the footer

  // Fallbacks
  const footerTitle = footer?.title || "Avery Trailers";
  const footerSubtitle =
    footer?.subtitle ||
    "Quality custom trailers made with care in the heart of the Michigan.";

  const businessName =
    contact?.businessLegalName || "Avery Buildings & Barns LLC";
  const streetAddress = contact?.streetAddress || "58999 Farrand Rd, Colon, MI";
  const phoneNumber = contact?.phoneNumber || "12695033965";
  const primaryContactEmail =
    contact?.primaryContactEmail || "jhavery2011@gmail.com";
  const googleMapsLink =
    contact?.googleMapsLink ||
    "https://www.google.com/maps/place/Avery+Building+And+Barns/@41.9414105,-85.3408577,1559m/data=!3m2!1e3!4b1!4m6!3m5!1s0x8817b7a05dec99cd:0x2effd22597a9922c!8m2!3d41.9414105!4d-85.3408577!16s%2Fg%2F11f3n8wmvk?entry=ttu&g_ep=EgoyMDI1MDcwOS4wIKXMDSoASAFQAw%3D%3D";

  return (
    <footer className="bg-gray-950 border-t border-main-blue">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 py-12">
          {/* Logo and Description */}
          <div className="w-full md:w-1/4 shrink-0 flex gap-8">
            <Link href="/">
              <Image
                src="/Avery-Logo.svg"
                alt="Avery Logo"
                width={192}
                height={192}
                className="transition-all duration-300 hover:brightness-85"
              />
            </Link>
            <div>
              <Link
                title="Home"
                href="/"
                className="transition-colors duration-200 text-gray-200 font-heading text-lg hover:text-light-blue"
              >
                {footerTitle as string}
              </Link>
              <p className="text-gray-400 text-sm mt-2">
                {footerSubtitle as string}
              </p>
            </div>
          </div>

          {/* Navigation Links - Horizontal */}
          <div className="flex flex-wrap w-full gap-x-12 gap-y-6 justify-center">
            {navLinks
              .filter(
                (link) => !["home", "contact"].includes(link.name.toLowerCase())
              )
              .map((link) => (
                <div key={link.name} className="flex-1 min-w-[120px]">
                  {link.dropdown ? (
                    <>
                      <Link
                        href={link.href}
                        className="font-semibold text-gray-300 hover:text-light-blue"
                      >
                        {link.name}
                      </Link>

                      <ul className="space-y-1 text-sm mt-1 ml-2">
                        {link.dropdown.map((sublink) => (
                          <li key={sublink.href}>
                            <Link
                              href={sublink.href}
                              className="text-gray-400 hover:text-light-blue"
                            >
                              {sublink.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className="font-semibold text-gray-300 hover:text-light-blue"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
          </div>

          {/* Contact Info */}
          <div className="max-w-xs">
            <h4 className="text-gray-300 font-semibold mb-2 hover:text-light-blue">
              <Link href="/contact">Get in Touch</Link>
            </h4>

            <p className="text-gray-400 text-sm leading-relaxed truncate">
              <a
                href={`tel:${formatPhoneNumber(phoneNumber, "link")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue flex items-center gap-2"
              >
                <PhoneIcon size={16} />
                {formatPhoneNumber(phoneNumber, "display")}
              </a>
              <a
                href={`mailto:${primaryContactEmail}`}
                className="hover:text-light-blue flex items-center gap-2"
              >
                <Mail size={16} /> {primaryContactEmail}
              </a>
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-blue flex items-center gap-2"
              >
                <MapPin size={16} /> {streetAddress}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-500/20 py-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {businessName}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
