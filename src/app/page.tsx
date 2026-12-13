import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Services } from "@/components/Services";
import { RecentWork } from "@/components/RecentWork";
import { QuoteForm } from "@/components/QuoteForm";
import { HoursLocation } from "@/components/HoursLocation";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Services />
        <RecentWork />
        <QuoteForm />
        <HoursLocation />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
