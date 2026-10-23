import Footer from "~/components/Footer";
import { GetStarted } from "./components/GetStarted";
import { Hero } from "./components/Hero";
import { LinkReport } from "./components/LinkReport";
import { Navigation } from "./components/Navigation";
import { RouteSteps } from "./components/RouteSteps";

const HomePage = () => (
  <div className="min-h-screen">
    <Navigation />
    <main>
      <Hero />
      <RouteSteps />
      <LinkReport />
      <GetStarted />
    </main>
    <Footer />
  </div>
);

export default HomePage;
