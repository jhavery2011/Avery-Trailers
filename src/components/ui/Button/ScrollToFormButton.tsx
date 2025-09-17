"use client";

import { scrollToId } from "@/lib/utils/utils";
import { Button } from "./Button";

export function ScrollToFormButton() {
  return (
    <Button
      onClick={() => scrollToId("contact-form")}
      variant="secondary"
      theme="light"
      className="flex-1 md:min-h-[80px] min-h-[64px] justify-center"
    >
      Message Us
    </Button>
  );
}
