import { Text } from "@react-email/components";
import { BaseLayout } from "./_base-layout";
import * as React from "react";

interface WelcomeEmailProps {
  name?: string | null;
}

export default function WelcomeEmail({ name }: WelcomeEmailProps) {
  return (
    <BaseLayout preview="Welcome to Starter App!">
      <Text
        style={{
          fontSize: "20px",
          fontWeight: "600",
          color: "#1a1a1a",
          margin: "0 0 16px 0",
        }}
      >
        Welcome{name ? `, ${name}` : ""}!
      </Text>
      <Text
        style={{
          fontSize: "14px",
          color: "#525f7f",
          lineHeight: "24px",
          margin: "0 0 16px 0",
        }}
      >
        Thanks for signing up. Your account is ready to go. You can start
        creating projects right away from your dashboard.
      </Text>
      <Text
        style={{
          fontSize: "14px",
          color: "#525f7f",
          lineHeight: "24px",
          margin: "0",
        }}
      >
        If you have any questions, just reply to this email. We&apos;re happy to
        help.
      </Text>
    </BaseLayout>
  );
}
