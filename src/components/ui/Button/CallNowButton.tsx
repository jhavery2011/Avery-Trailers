import { getContentfulContact } from "@/lib/contentful/getContentfulContact";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { Button } from "./Button";

interface CallNowButtonProps {
  className?: string;
  phone?: string; // required now, no fallback logic
}

export async function CallNowButton({ className, phone }: CallNowButtonProps) {
  const contactInfo = await getContentfulContact();
  const defaultPhone = contactInfo?.phoneNumber;

  const numberToCall = phone ? phone : defaultPhone;

  return (
    <Button
      as="a"
      href={`tel:${formatPhoneNumber(numberToCall as string, "link")}`}
      className={className}
      theme="light"
      showPhoneIcon
    >
      Call Now
    </Button>
  );
}
