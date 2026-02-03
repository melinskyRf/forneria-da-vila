import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Menu from "@/components/Menu";
import Promotions from "@/components/Promotions";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Menu />
      <Promotions />
      <Reviews />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
