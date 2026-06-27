import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";

export default function AppShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pb-24">
      <AppHeader />
      <main className="mx-auto w-full max-w-3xl">{children}</main>
      <BottomNav />
    </div>
  );
}
