export default function Pricing() {
  return (
    <div className="grid grid-cols-12 mt-12">

      <div className="col-start-2 col-span-10 md:col-start-3 md:col-span-3">
        <h1 className="text-xl font-medium mb-3">Unbeatable pricing</h1>
        <p className="mb-8">
          We pioneered the concept of discount broking and price transparency in
          India. Flat fees and no hidden charges.
        </p>

        <a className="text-[#387ed1] hover:text-[#224674]" href="">
          See pricing <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>


      <div className="mt-4 mr-4 md:mr-0 md:mt-0 col-start-2 col-span-10 md:col-start-7 md:col-span-4">
        <div className="grid sm:grid-cols-2 sm:grid-rows-2 ">
          <div className="flex items-center">
            <img
              className="w-30"
              src="../../../media/images/pricingEquity.svg"
              alt=""
            />
            <p className="text-xs font-light">Free account opening</p>
          </div>

          <div className="flex items-center">
            <img
              className="w-30"
              src="../../../media/images/pricingEquity.svg"
              alt=""
            />
            <p className="text-xs font-light">Free equity delivery and direct mutual funds</p>
          </div>

          <div className="flex items-center">
            <img
              className="w-30"
              src="../../../media/images/intradayTrades.svg"
              alt=""
            />
            <p className="text-xs font-light">Intraday and F&O</p>
          </div>
        </div>
      </div>
    </div>
  );
}
