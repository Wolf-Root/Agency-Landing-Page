import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/sections/Hero";
import Newsleter from "./components/sections/Newsleter";
import OurTeam from "./components/sections/OurTeam";
import Service from "./components/sections/Service";
import TestMonials from "./components/sections/TestMonials";

export default function App() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-4 justify-between overflow-x-hidden">
        <Hero />
        <Service />
        <TestMonials />
        <OurTeam />
        <Newsleter />
      </main>
      <Footer />
    </>
  );
}
