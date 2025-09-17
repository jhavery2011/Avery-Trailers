"use client";

import Container from "@/components/ui/Container";
import { ContactInfoData } from "@/lib/contentful/getContentfulContact";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

interface Props {
  contactData: ContactInfoData;
}

export default function ContactPageClient({ contactData }: Props) {
  return (
    <>
      <ContactForm
        toEmail={contactData.primaryContactEmail}
        className="mb-24 max-w-4xl"
        negativeTopMargin
      />
      <Container>
        <ContactInfo {...contactData} />
      </Container>
    </>
  );
}
