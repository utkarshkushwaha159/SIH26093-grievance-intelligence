import CitizenLayout from '@/components/layouts/CitizenLayout';

export default function CitizenRootLayout({ children }: { children: React.ReactNode }) {
  return <CitizenLayout>{children}</CitizenLayout>;
}
