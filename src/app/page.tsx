import {
  Navbar,
  Hero,
  Features,
  ProductPreview,
  UseCases,
  HowItWorks,
  Footer,
} from '@/components/landing';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ProductPreview />
        <UseCases />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
