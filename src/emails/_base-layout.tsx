import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Hr,
  Preview,
} from "@react-email/components";
import * as React from "react";

interface BaseLayoutProps {
  preview: string;
  children: React.ReactNode;
}

const appName = "Starter App";

export function BaseLayout({ preview, children }: BaseLayoutProps) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: "#f6f9fc",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          margin: "0",
          padding: "0",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e6ebf1",
            borderRadius: "6px",
            margin: "40px auto",
            padding: "40px",
            maxWidth: "480px",
          }}
        >
          <Text
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "#1a1a1a",
              margin: "0 0 24px 0",
            }}
          >
            {appName}
          </Text>

          {children}

          <Hr
            style={{
              borderColor: "#e6ebf1",
              margin: "32px 0 16px 0",
            }}
          />
          <Text
            style={{
              color: "#8898aa",
              fontSize: "12px",
              lineHeight: "16px",
              margin: "0",
            }}
          >
            This email was sent by {appName}. If you did not expect this email,
            you can safely ignore it.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
