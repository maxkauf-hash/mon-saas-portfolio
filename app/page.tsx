import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Bestsellers } from "@/components/Bestsellers";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Bestsellers />
    </main>
  );
}