import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Logos from "@/components/Logos";
import Process from "@/components/Process";
import UseCases from "@/components/UseCases";
import Testimonials from "@/components/Testimonials/Testimonials";
import Pricing from "@/components/Pricing";
import ContactForm from "@/components/ContactForm/ContactForm";
import SocialMedia from "@/components/SocialMedia/SocialMedia";
import Compare from "@/components/Compare";
import Features from "@/components/Features";
import Roadmap from "@/components/Roadmap";
import Implementation from "@/components/Implementation/Implementation";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <Hero />
      <Logos />
      <Process />
      <UseCases />
      <Compare />
      <Testimonials />
      <Pricing />
      <Features />
      <Implementation />
      <Roadmap />
      <ContactForm />
      <Faq />
      <Cta />
      <SocialMedia />
      <Footer />
    </>
  );
}
