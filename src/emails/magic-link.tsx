import { Text, Button, Section } from "@react-email/components";
import { BaseLayout } from "./_base-layout";
import * as React from "react";

interface MagicLinkEmailProps {
  url: string;
}

export default function MagicLinkEmail({ url }: MagicLinkEmailProps) {
  return (
    <BaseLayout preview="Your sign-in link for Starter App">
      <Text
        style={{
          fontSize: "20px",
          fontWeight: "600",
          color: "#1a1a1a",
          margin: "0 0 16px 0",
        }}
      >
        Sign in to your account
      </Text>
      <Text
        style={{
          fontSize: "14px",
          color: "#525f7f",
          lineHeight: "24px",
          margin: "0 0 24px 0",
        }}
      >
        Click the button below to sign in to your account. This link will expire
        in 24 hours.
      </Text>

      <Section style={{ textAlign: "center" as const, margin: "32px 0" }}>
        <Button
          href={url}
          style={{
            backgroundColor: "#0a0a0a",
            borderRadius: "6px",
            color: "#ffffff",
            display: "inline-block",
            fontSize: "14px",
            fontWeight: "600",
            lineHeight: "1",
            padding: "12px 24px",
            textDecoration: "none",
            textAlign: "center" as const,
          }}
        >
          Sign in
        </Button>
      </Section>

      <Text
        style={{
          fontSize: "12px",
          color: "#8898aa",
          lineHeight: "20px",
          margin: "0",
        }}
      >
        If the button doesn&apos;t work, copy and paste this URL into your
        browser: {url}
      </Text>
    </BaseLayout>
  );
}
