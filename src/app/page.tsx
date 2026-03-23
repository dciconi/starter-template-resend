import { HomeButtons } from "./home-buttons";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Next.js Starter Template
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Auth, database, email, and UI — all wired up. Sign in and start
        building.
      </p>
      <HomeButtons />
    </div>
  );
}
