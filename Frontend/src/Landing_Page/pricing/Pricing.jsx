import Brockerage from "./Brokerage"
import Hero from "./Hero"
import ChargesSection from "./ChargesSection"
import ChargesTable from "./ChargesTable"
import RestChargesTables from "./RestChargesTables"
export default function Pricing(){
    return(
        <div>
            <Hero/>
            <Brockerage/>
            <ChargesTable/>
            <RestChargesTables/>
            <ChargesSection/>
        </div>
    )
}