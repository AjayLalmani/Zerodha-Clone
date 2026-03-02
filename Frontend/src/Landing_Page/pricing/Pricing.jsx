import Brockerage from "./Brokerage"
import Hero from "./Hero"
import ChargesSection from "./ChargesSection"
import ChargesTable from "./ChargesTable"
export default function Pricing(){
    return(
        <div>
            <Hero/>
            <Brockerage/>
            <ChargesTable/>
            <ChargesSection/>
        </div>
    )
}