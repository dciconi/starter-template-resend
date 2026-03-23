import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import MagicLinkEmail from "@/emails/magic-link";
import WelcomeEmail from "@/emails/welcome";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    // Email magic link — primary sign-in method
    Resend({
      from: process.env.EMAIL_FROM!,
      async sendVerificationRequest({ identifier: email, url }) {
        await sendEmail({
          to: email,
          subject: "Sign in to Starter App",
          react: MagicLinkEmail({ url }),
        });
      },
    }),

    // GitHub OAuth — no special setup needed beyond creating an OAuth app
    GitHub,

    // Google OAuth — requires Cloud Console setup and verification for public access
    Google,
  ],
  pages: {
    signIn: "/sign-in",
  },
  events: {
    // Send a welcome email when a new user is created (any provider)
    async createUser({ user }) {
      if (user.email) {
        await sendEmail({
          to: user.email,
          subject: "Welcome to Starter App!",
          react: WelcomeEmail({ name: user.name }),
        });
      }
    },
  },
  callbacks: {
    authorized({ auth: session, request: { nextUrl } }) {
      const isLoggedIn = !!session?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");

      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // redirect to sign-in
      }

      return true;
    },
  },
});
