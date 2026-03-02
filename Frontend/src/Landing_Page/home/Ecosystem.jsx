export default function Ecosystem(){
    return(
        <div className="grid grid-cols-12 mt-12 gap-6">
            <div className="col-start-2 col-span-10 lg:col-start-3 lg:col-span-3">
                <h1 className="font-medium text-2xl mb-12">Trust with confidence</h1>

                <h2 className="text-xl font-medium mb-3">Customer-first always</h2>
                <p className="mb-8">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

                <h2 className="text-xl font-medium mb-3">No spam or gimmicks</h2>
                <p className="mb-8">No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>

                <h2 className="text-xl font-medium mb-3">The Zerodha universe</h2>
                <p className="mb-8">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

                <h2 className="text-xl font-medium mb-3">Do better with money</h2>
                <p className="mb-8">With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
            </div>
            <div className="col-start-2 col-span-10 lg:col-start-6 lg:col-span-5">
                <img className="" src="../../../media/images/ecosystem.png" alt="" />
                <div className="text-center">
                    <a className="text-[#387ed1] hover:text-[#224674]" href="">Explore our product<i class="fa-solid fa-arrow-right"> </i></a>
                    <a className="ml-6 text-[#387ed1] hover:text-[#224674]" href="">Try kite demo <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>

            <img className="mt-6 mb-20 col-start-2 col-span-10 md:col-start-4 md:col-span-6" src="../../../media/images/press-logos.png" alt="" />
        </div>
    )
}