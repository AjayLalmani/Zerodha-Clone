import Awards from "./Awards";
import Education from "./Education";
import Hero from "./Hero";
import Stats from "./Stats";
import OpenAccount from "../OpenAccount";
import Pricing from "./Pricing"
import Ecosystem from "./Ecosystem"

export default function Homepage() {
  return (
    <div>
      <Hero />
      <Ecosystem/>
      <Pricing/>
      <Education/>
      <OpenAccount/>
    </div>
  );
}
