import Container from "@/src/components/common/Container";
import Header from "@/src/components/layout/header/Header";
import Footer from "@/src/components/layout/footer/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <Container>
          <Header />
        </Container>
      </div>

      <main className="pt-20">
        {children}
      </main>

      <Footer />
    </>
  );
}