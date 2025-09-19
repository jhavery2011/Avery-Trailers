import { formatPhoneNumber } from "@/lib/utils/utils";
import { Button } from "./Button";
import { getSingleContentful } from "@/lib/contentful/getContentful";
import { ContactData } from "@/lib/contentful/types/ContactData";

interface CallNowButtonProps {
  className?: string;
  phone?: string; // required now, no fallback logic
}

export async function CallNowButton({ className, phone }: CallNowButtonProps) {
  const contactInfo = await getSingleContentful<ContactData>("contactUs");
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
