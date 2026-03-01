import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Support from "@/components/ui/support";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      {children}
      <Support />
      <Footer />
    </>
  );
}
