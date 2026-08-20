import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Product from "@/components/Product";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import Comparison from "@/components/Comparison";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Product />
        <HowItWorks />
        <Reviews />
        <Comparison />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
