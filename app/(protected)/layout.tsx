import { requireAuthForPage } from "@/features/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuthForPage();
  return (
    <div className="flex-1 flex w-full justify-center items-center">
      {children}
    </div>
  );
}
