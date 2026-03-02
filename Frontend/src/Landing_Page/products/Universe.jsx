export default function Universe() {
  return (
    <div className="text-center my-20 px-10 lg:px-60">
      <h1 className="text-xl">
        Want to know more about our technology stack? Check out the Zerodha.tech
        blog.
      </h1>
      <div className="mt-20">
        <h1 className="text-xl my-4">The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="lg:grid lg:grid-cols-3 md:grid md:grid-cols-2 gap-15 mt-12">
            
          <div className="lg:col-start-1 md:col-start-1 lg:col-span-1 md:col-span-1 mt-8">
            <a className="hover:opacity-70" href="https://www.zerodhafundhouse.com/">
            <img
              className="m-auto h-12 mb-3"
              src="../../../media/images/zerodhaFundhouse.png"
              alt="fundHouseImg"
            />
            <span className="text-xs text-gray-500">
              Our asset management venture <br />
              that is creating simple and transparent index <br />
              funds to help you save for your goals.
            </span>
            </a>
          </div>
          
          <div className="lg:col-start-2 md:col-start-2 lg:col-span-1 md:col-span-1 mt-8">
            <a className="hover:opacity-70" href="https://www.streak.tech/">
            <img
              className="m-auto h-12 mb-3"
              src="../../../media/images/streakLogo.png"
              alt=""
            />
            <span class="text-xs text-gray-500">
              Systematic trading platform <br />
              that allows you to create and backtest <br />
              strategies without coding.
            </span>
            </a>
          </div>
          <div className="lg:col-start-3 md:col-start-1 lg:col-span-1 md:col-span-1 mt-8">
            <a className="hover:opacity-70" href="https://sensibull.com/">
            <img
              className="m-auto h-10 mb-3"
              src="../../../media/images/sensibullLogo.svg"
              alt=""
            />
            <span class="text-xs text-gray-500">
              Options trading platform that lets you <br />
              create strategies, analyze positions, and examine <br />
              data points like open interest, FII/DII, and more.
            </span>
            </a>
          </div>
          <div className="lg:col-start-1 md:col-start-2 lg:col-span-1 md:col-span-1 mt-8">
            <a className="hover:opacity-70" href="https://smallcase.zerodha.com/">
            <img
              className="m-auto h-12 mb-3"
              src="../../../media/images/smallcaseLogo.png"
              alt=""
            />
            <span class="text-xs text-gray-500">
              Thematic investing platform <br />
              that helps you invest in diversified <br />
              baskets of stocks on ETFs.
            </span>
            </a>
          </div>
          <div className="lg:col-start-2 md:col-start-1 lg:col-span-1 md:col-span-1 mt-8">
            <a className="hover:opacity-70" href="https://www.tijorifinance.com/dashboard/">
            <img
              className="m-auto h-12 mb-3"
              src="../../../media/images/tijori.svg"
              alt=""
            />
            <span class="text-xs text-gray-500">
              Investment research platform <br />
              that offers detailed insights on stocks, <br />
              sectors, supply chains, and more.
            </span>
            </a>
          </div>
          <div className="lg:col-start-3 md:col-start-2 lg:col-span-1 md:col-span-1 mt-8">
            <a className="hover:opacity-70" href="https://joinditto.in/">
            <img
              className="m-auto h-12 mb-3"
              src="../../../media/images/dittoLogo.png"
              alt=""
            />
            <span class="text-xs text-gray-500">
              Personalized advice on life <br />
              and health insurance. No spam <br />
              and no mis-selling.
            </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
