import { ContactInfoData } from "@/lib/contentful/getContentfulContact";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { LucideIcon, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

// For card below
interface ContactCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  href?: string;
  external?: boolean;
}

export default function ContactInfo({
  primaryContactEmail,
  streetAddress,
  googleMapsLink,
  phoneNumber,
}: ContactInfoData) {
  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-24">
      <ContactCard
        icon={Phone}
        title="Phone"
        href={`tel:${formatPhoneNumber(phoneNumber, "link")}`}
      >
        {formatPhoneNumber(phoneNumber, "display")}
      </ContactCard>

      <ContactCard
        icon={Mail}
        title="Email"
        href={`mailto:${primaryContactEmail}`}
      >
        {primaryContactEmail}
      </ContactCard>

      <ContactCard
        icon={MapPin}
        title={"Main Office"}
        href={googleMapsLink}
        external
      >
        {streetAddress}
      </ContactCard>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  children,
  href,
  external = false,
}: ContactCardProps) {
  const Wrapper = href
    ? external
      ? "a"
      : Link
    : ({ children }: any) => <>{children}</>;

  const wrapperProps = href
    ? external
      ? { href, target: "_blank", rel: "noopener noreferrer" }
      : { href }
    : {};

  return (
    <Wrapper {...wrapperProps}>
      <div className="group bg-white/20 rounded-xl p-5 shadow-sm hover:shadow-md transition-colors cursor-pointer hover:text-main-blue hover:bg-white/30 flex flex-col justify-between h-full text-center">
        <div>
          <Icon
            className="mx-auto text-primary mb-3 group-hover:text-main-blue transition-colors"
            size={32}
          />
          <h3 className="font-semibold text-xl mb-3 text-primary group-hover:text-main-blue transition-colors">
            {title}
          </h3>
        </div>
        <div>{children}</div>
      </div>
    </Wrapper>
  );
}
