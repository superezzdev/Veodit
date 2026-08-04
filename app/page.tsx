import {
  Header,
  Hero,
  TrustedBy,
  Features,
  HowItWorks,
  Showcase,
  WhyChooseUs,
  Pricing,
  GitHubRepo,
  FAQ,
  CTA,
  Footer,
} from "@/components/landing";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <Showcase />
        <WhyChooseUs />
        <Pricing />
        <GitHubRepo />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
