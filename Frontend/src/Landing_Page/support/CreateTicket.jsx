export default function CreateTicket() {
  return (
    <div className="lg:px-40 px-5 md:grid md:gap-10 md:grid-cols-12 mt-6">

       <div className="block md:hidden mb-3 h-35 bg-[#fff4e6] border-l-4 border-[#ff9100]">
            <ul className="list-disc list-inside text-[#387ed1] p-3 underline">
                <li className="hover:text-[#245086]"><a href="https://zerodha.com/marketintel/bulletin/443598/surveillance-measure-on-scrips-march-2026">Surveillance measure on scrips - March 2026</a></li>
                <li className="hover:text-[#245086] pt-2"><a href="https://zerodha.com/marketintel/bulletin/443595/rights-entitlements-listing-in-march-2026">Rights Entitlements listing in March 2026</a></li>
            </ul>
        </div> 
      <div className="col-start-1 col-span-9 ">
        <div className="border border-gray-200 hover:scale-101 ease-in duration-150 h-15  flex">
          <div className="h-full bg-blue-100 w-15 flex justify-center items-center text-[#387ed1]">
            <span class="material-symbols-outlined">add_circle</span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="text-xl pl-3 pt-3">Account Opening</h1>
            <span class="material-symbols-outlined mt-5 mr-4 text-[#387ed1]">keyboard_arrow_down</span>
          </div>
        </div>
        <div className="border border-gray-200 hover:scale-101 ease-in duration-150 h-15 mt-6 flex">
          <div className="h-full bg-blue-100 w-15 flex justify-center items-center text-[#387ed1]">
            <span class="material-symbols-outlined">account_circle</span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="text-xl pl-3 pt-3">Your Zerodha Account</h1>
            <span class="material-symbols-outlined mt-5 mr-4 text-[#387ed1]">keyboard_arrow_down</span>
          </div>
          
        </div>
        <div className="border border-gray-200 hover:scale-101 ease-in duration-150 h-15 mt-6 flex">
          <div className="h-full bg-blue-100 w-15 flex justify-center items-center text-[#387ed1]">
            <span class="material-symbols-outlined">filter_retrolux</span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="text-xl pl-3 pt-3">Kite</h1>
            <span class="material-symbols-outlined mt-5 mr-4 text-[#387ed1]">keyboard_arrow_down</span>
          </div>
        </div>
        <div className="border border-gray-200 hover:scale-101 ease-in duration-150 h-15 mt-6 flex">
          <div className="h-full bg-blue-100 w-15 flex justify-center items-center text-[#387ed1]">
            <span class="material-symbols-outlined">currency_rupee_circle</span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="text-xl pl-3 pt-3">Funds</h1>
            <span class="material-symbols-outlined mt-5 mr-4 text-[#387ed1]">keyboard_arrow_down</span>
          </div>
        </div>
        <div className="border border-gray-200 hover:scale-101 ease-in duration-150 h-15 mt-6 flex">
          <div className="h-full bg-blue-100 w-15 flex justify-center items-center text-[#387ed1]">
            <span class="material-symbols-outlined">copyright</span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="text-xl pl-3 pt-3">Console</h1>
            <span class="material-symbols-outlined mt-5 mr-4 text-[#387ed1]">keyboard_arrow_down</span>
          </div>
        </div>
        <div className="border border-gray-200 hover:scale-101 ease-in duration-150 h-15 mt-6 flex">
          <div className="h-full bg-blue-100 w-15 flex justify-center items-center text-[#387ed1]">
            <span class="material-symbols-outlined">paid</span>
          </div>
          <div className="flex w-full justify-between">
            <h1 className="text-xl pl-3 pt-3">Coin</h1>
            <span class="material-symbols-outlined mt-5 mr-4 text-[#387ed1]">keyboard_arrow_down</span>
          </div>
        </div>
      </div>
      <div className="col-start-10 col-span-4 mt-3 md:mt-0">
        <div className="hidden md:block h-35 bg-[#fff4e6] border-l-4 border-[#ff9100]">
            <ul className="list-disc list-inside text-[#387ed1] p-3 underline">
                <li className="hover:text-[#245086]"><a href="https://zerodha.com/marketintel/bulletin/443598/surveillance-measure-on-scrips-march-2026">Surveillance measure on scrips - March 2026</a></li>
                <li className="hover:text-[#245086] pt-2"><a href="https://zerodha.com/marketintel/bulletin/443595/rights-entitlements-listing-in-march-2026">Rights Entitlements listing in March 2026</a></li>
            </ul>
        </div>
        <div>
            <table className="border border-gray-100 mt-5 w-full text-left">
                <tr className="border border-gray-100 h-12 bg-gray-100">
                    <th className="px-5 text-gray-800">Quick Links</th>
                </tr>

                <tr className="border border-gray-100 h-12">
                    <td className="px-5 text-[#387ed1] hover:text-[#245086]"><a href="">1. Track Account Opening</a></td>
                </tr>

                <tr className="border border-gray-100 h-12">
                    <td className="px-5 text-[#387ed1] hover:text-[#245086]"><a href="">2. Track Segment Activation</a></td>
                </tr>

                <tr className="border border-gray-100 h-12">
                    <td className="px-5 text-[#387ed1] hover:text-[#245086]"><a href="">3. Intraday margins</a></td>
                </tr>

                <tr className="border border-gray-100 h-12">
                    <td className="px-5 text-[#387ed1] hover:text-[#245086]"><a href="">4. Kite user manual</a></td>
                </tr>

                <tr className="border border-gray-100 h-12">
                    <td className="px-5 text-[#387ed1] hover:text-[#245086]"><a href="">5. Learn how to create a ticket</a></td>
                </tr>
            </table>
        </div>
      </div>
    </div>
  );
}
