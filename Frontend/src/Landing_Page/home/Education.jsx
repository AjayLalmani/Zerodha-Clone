export default function Education(){
    return(
        <div className="grid grid-cols-12 mt-28 gap-6">
            <div className="col-start-2 col-span-10 lg:col-start-3 lg:col-span-3">
                <img className="" src="../../../media/images/education.svg" alt="" />
                <div className="text-center">
                    
                    
                </div>
            </div>
            <div className="col-start-2 col-span-10 lg:col-start-7 lg:col-span-4">

                <h1 className="font-medium text-2xl mb-6">Free and open market education</h1>
                <p className="mb-3">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                <a className="text-[#387ed1] font-medium hover:text-[#224674]" href="">Varsity <i class="fa-solid fa-arrow-right"> </i></a>
                <p className="mt-8 mb-3">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                <a className=" text-[#387ed1] font-medium hover:text-[#224674]" href="">TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
            </div>

            
        </div>
    )
}