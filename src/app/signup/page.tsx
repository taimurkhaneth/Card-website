import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = { title: "Create an account" };

export default async function Signup({ searchParams }: { searchParams: Promise<{ next?: string; design?: string }> }) {
  const { next, design } = await searchParams;
  return (
    <AuthShell title="Make your card" sub="Free to try. You only pay when you are ready to send it.">
      <AuthForm mode="signup" next={next} design={design} />
    </AuthShell>
  );
}
