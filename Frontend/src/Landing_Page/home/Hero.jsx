export default function Hero(){
    return(
        <div className="grid grid-cols-12 gap-2">
            
            <img className="col-span-10 col-start-2 sm:col-span-6 sm:col-start-4 mt-12 mb-6"  src="../../../media/images/homeHero.png" alt="" />
            <h1 className="col-start-3 text-center col-span-8 text-2xl font-medium">Invest in everything</h1>
            <p className="col-start-3 text-center col-span-8 text-xl mt-1">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
            <button className="zerodha-btn">Sign up for free</button>
           
        </div>
        
    )
}