import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Services } from "../components/Services";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Workflow } from "../components/Workflow";
import { Team } from "../components/Team";
import { Testimonials } from "../components/Testimonials";
import { Contact } from "../components/Contact";
import { CTA } from "../components/CTA";

export const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Workflow />
      <Team />
      <Testimonials />
      <Contact />
      <CTA />
    </>
  );
};
