import MainLayout from "@/src/components/layout/volunteer/MainLayout";

export default function VolunteerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}