import type { Metadata } from "next";
import Nav from "@/components/main/Nav";
import Hero from "@/components/main/Hero";
import About from "@/components/main/About";
import Skills from "@/components/main/Skills";
import Projects from "@/components/main/Projects";
import Timeline from "@/components/main/Timeline";
import Contact from "@/components/main/Contact";
import Footer from "@/components/main/Footer";

export const metadata: Metadata = {
  title: "/main — Maulidin Mahdi",
  description:
    "Shopify, Laravel, WordPress, Angular & Node.js — selected projects from Maulidin Mahdi, and how to get in touch.",
};

export default function MainPage() {
  return (
    <main className="bg-paper">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
    </main>
  );
}
