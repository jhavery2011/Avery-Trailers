"use client";

import Container from "@/components/ui/Container";
import { ContactData } from "@/lib/contentful/types/ContactData";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

interface Props {
  contactData: ContactData;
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
