import { useState } from "react";
export default function ChargesTable() {
  const [isActiveEquity, setIsActiveEquity] = useState(true);
  const [isActiveCurrency, setIsActiveCurrency] = useState(false);
  const [isActiveCommodity, setIsActiveCommodity] = useState(false);
  const [isActiveFAndO, setIsActiveFAndO] = useState(false);

  const handleEquity = () => {
    setIsActiveEquity(true);
    setIsActiveCommodity(false);
    setIsActiveCurrency(false);
    setIsActiveFAndO(false);
  };

  const handleCommodity = () => {
    setIsActiveCommodity(true);
    setIsActiveEquity(false);
    setIsActiveCurrency(false);
    setIsActiveFAndO(false);
  };

  const handleCurrency = () => {
    setIsActiveCurrency(true);
    setIsActiveEquity(false);
    setIsActiveCommodity(false);
    setIsActiveFAndO(false);
  };

  const handleFAndO = ()=>{
    setIsActiveFAndO(true);
    setIsActiveCurrency(false);
    setIsActiveEquity(false);
    setIsActiveCommodity(false);
  }

  return (
    <div className="lg:px-50 px-5 mt-25 pb-4">
      <div className="flex items-center">
        <h1
          className={
            isActiveEquity
              ? "mb:text-2xl text-lg font-medium text-gray-600 cursor-pointer border-b-2 border-[#387ed1] pb-2 md:px-10 px-5"
              : "mb:text-2xl text-lg font-medium text-[#387ed1] cursor-pointer pb-2 md:px-10 px-5"
          }
          onClick={handleEquity}
        >
          Equity
        </h1>
          
        <h1
          className={
            isActiveFAndO
              ? "block md:hidden text-lg font-medium text-gray-600 cursor-pointer border-b-2 border-[#387ed1] pb-2 md:px-10 px-5"
              : "block md:hidden text-lg font-medium text-[#387ed1] cursor-pointer pb-2 md:px-10 px-5"
          }
          onClick={handleFAndO}
        >
          F&O
        </h1>  
        <h1
          className={
            isActiveCurrency
              ? "mb:text-2xl text-lg font-medium text-gray-600 cursor-pointer border-b-2 border-[#387ed1] pb-2 md:px-10 px-5"
              : "mb:text-2xl text-lg font-medium text-[#387ed1] cursor-pointer pb-2 md:px-10 px-5"
          }
          onClick={handleCurrency}
        >
          Currency
        </h1>

        <h1
          className={
            isActiveCommodity
              ? "mb:text-2xl text-lg font-medium text-gray-600 cursor-pointer border-b-2 border-[#387ed1] pb-2 md:px-10 px-5"
              : "mb:text-2xl text-lg font-medium text-[#387ed1] cursor-pointer pb-2 md:px-10 px-5"
          }
          onClick={handleCommodity}
        >
          Commodity
        </h1>
      </div>
      <hr className=" text-[#ebebeb]" />

      {/* Equity Table */}
      {isActiveEquity ? (
        <div className="overflow-x-auto mt-10">
          <table className="border w-full border-gray-300 text-sm text-left">
            <thead className="border-y border-gray-200">
              <tr>
                <th className="mx-8 px-3 py-3 "></th>
                <th className="mx-8 px-3 py-3">Equity delivery</th>
                <th className="mx-8 px-3 py-3">Equity intraday</th>
                <th className="mx-8 px-3 py-3 hidden md:table-cell">F&O - Futures</th>
                <th className="mx-8 px-3 py-3 hidden md:table-cell">F&O - Options</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Brokerage</td>
                <td className="w-45 py-3 px-3.5">Zero Brokerage</td>
                <td className="w-45 py-3 px-3.5">
                  0.03% or Rs. 20/executed order whichever is lower
                </td>
                <td className="w-45 py-3 px-3 hidden md:table-cell">
                  0.03% or Rs. 20/executed order whichever is lower
                </td>
                <td className="w-45 py-3 px-3 hidden md:table-cell">
                  Flat Rs. 20 per executed order
                </td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">STT/CTT</td>
                <td className="w-45 py-3 px-3.5">0.1% on buy & sell</td>
                <td className="w-45 py-3 px-3.5">0.025% on the sell side</td>
                <td className="w-45 py-3 px-3 hidden md:table-cell">0.02% on the sell side</td>
                <td className="w-45 py-3 px-3 hidden md:table-cell">
                  <ul className="list-disc list-inside">
                    <li>
                      0.125% of the intrinsic value on options that are bought
                      and exercised
                    </li>
                    <li>0.1% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Transaction charges</td>
                <td className="w-45 py-3 px-3.5">
                  NSE: 0.00297% <br /> BSE: 0.00375%
                </td>
                <td className="w-45 py-3 px-3.5">
                  NSE: 0.00297% <br /> BSE: 0.00375%
                </td>
                <td className="w-45 py-3 px-3.5 hidden md:table-cell">
                  NSE: 0.00173% <br /> BSE: 0
                </td>
                <td className="w-45 py-3 px-3 hidden md:table-cell">
                  NSE: 0.03503% (on premium)
                  <br />
                  BSE: 0.0325% (on premium)
                </td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">GST</td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="w-45 py-3 px-3.5 hidden md:table-cell">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="w-45 py-3 px-3.5 hidden md:table-cell">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">SEBI charges</td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
                <td className="w-45 py-3 px-3. hidden md:table-cell5">₹10 / crore</td>
                <td className="w-45 py-3 px-3.5 hidden md:table-cell">₹10 / crore</td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">Stamp charges</td>
                <td className="w-45 py-3 px-3.5">
                  0.015% or ₹1500 / crore on buy side
                </td>
                <td className="w-45 py-3 px-3.5">
                  0.003% or ₹300 / crore on buy side
                </td>
                <td className="w-45 py-3 px-3.5 hidden md:table-cell">
                  0.002% or ₹200 / crore on buy side
                </td>
                <td className="w-45 py-3 px-3.5 hidden md:table-cell">
                  0.003% or ₹300 / crore on buy side
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        ""
      )}

      {/* FAndO */}
      {isActiveFAndO ? (
        <div className="overflow-x-auto mt-10">
          <table className="border w-full border-gray-300 text-sm text-left">
            <thead className="border-y border-gray-200">
              <tr>
                <th className="mx-8 px-3 py-3"></th>
                <th className="mx-8 px-3 py-3">F&O - Futures</th>
                <th className="mx-8 px-3 py-3">F&O - Options</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5 ">Brokerage</td>
                <td className="w-45 py-3 px-3 ">
                  0.03% or Rs. 20/executed order whichever is lower
                </td>
                <td className="w-45 py-3 px-3">
                  Flat Rs. 20 per executed order
                </td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5 ">STT/CTT</td>
                <td className="w-45 py-3 px-3.5">0.02% on the sell side</td>
                <td className="w-45 py-3 px-3.5">
                  <ul className="list-disc list-inside">
                    <li>
                      0.125% of the intrinsic value on options that are bought
                      and exercised
                    </li>
                    <li>0.1% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Transaction charges</td>
                <td className="w-45 py-3 px-3.5">
                  NSE: 0.00173% <br /> BSE: 0
                </td>
                <td className="w-45 py-3 px-3">
                  NSE: 0.03503% (on premium)
                  <br />
                  BSE: 0.0325% (on premium)
                </td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">GST</td>
                
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">SEBI charges</td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5 ">Stamp charges</td>
                <td className="w-45 py-3 px-3.5 ">
                  0.002% or ₹200 / crore on buy side
                </td>
                <td className="w-45 py-3 px-3.5">
                  0.003% or ₹300 / crore on buy side
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        ""
      )}

      {/* Currency Table */}
      {isActiveCurrency ? (
        <div className="overflow-x-auto mt-10">
          <table className="border w-full border-gray-300 text-sm text-left">
            <thead className="border-y border-gray-200">
              <tr>
                <th className="mx-8 px-3 py-3 "></th>
                <th className="mx-8 px-3 py-3">Currency futures</th>
                <th className="mx-8 px-3 py-3">Currency options</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Brokerage</td>
                <td className="w-45 py-3 px-3.5">
                  0.03% or ₹ 20/executed order whichever is lower
                </td>
                <td className="w-45 py-3 px-3.5">₹ 20/executed order</td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">STT/CTT</td>
                <td className="w-45 py-3 px-3.5">No STT</td>
                <td className="w-45 py-3 px-3.5">No STT</td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Transaction charges</td>
                <td className="w-45 py-3 px-3.5">
                  NSE: 0.00035% <br /> BSE: 0.00045%
                </td>
                <td className="w-45 py-3 px-3.5">
                  NSE: 0.0311% <br /> BSE: 0.001%
                </td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">GST</td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">SEBI charges</td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">Stamp charges</td>
                <td className="w-45 py-3 px-3.5">
                  0.0001% or ₹10 / crore on buy side
                </td>
                <td className="w-45 py-3 px-3.5">
                  0.0001% or ₹10 / crore on buy side
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        ""
      )}

      {/* Commodity Table */}
      {isActiveCommodity ? (
        <div className="overflow-x-auto mt-10">
          <table className="border w-full border-gray-300 text-sm text-left">
            <thead className="border-y border-gray-200">
              <tr>
                <th className="mx-8 px-3 py-3 "></th>
                <th className="mx-8 px-3 py-3">Currency futures</th>
                <th className="mx-8 px-3 py-3">Currency options</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Brokerage</td>
                <td className="w-45 py-3 px-3.5">
                  0.03% or ₹ 20/executed order whichever is lower
                </td>
                <td className="w-45 py-3 px-3.5">₹ 20/executed order</td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">STT/CTT</td>
                <td className="w-45 py-3 px-3.5">
                  0.01% on sell side (Non-Agri)
                </td>
                <td className="w-45 py-3 px-3.5">0.05% on sell side</td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">Transaction charges</td>
                <td className="w-45 py-3 px-3.5">
                  MCX: 0.0021%
                  <br />
                  NSE: 0.0001%
                </td>
                <td className="w-45 py-3 px-3.5">
                  MCX: 0.0418%
                  <br />
                  NSE: 0.001%
                </td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">GST</td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="w-45 py-3 px-3.5">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>

              <tr className="border-y border-gray-200">
                <td className="w-30 py-3 px-3.5">SEBI charges</td>
                <td className="w-45 py-3 px-3.5">
                  Agri: ₹1 / crore <br />Non-agri: ₹10 / crore
                </td>
                <td className="w-45 py-3 px-3.5">₹10 / crore</td>
              </tr>

              <tr className="border-y border-gray-200 bg-gray-50">
                <td className="w-30 py-3 px-3.5">Stamp charges</td>
                <td className="w-45 py-3 px-3.5">
                  0.002% or ₹200 / crore on buy side
                </td>
                <td className="w-45 py-3 px-3.5">
                  0.003% or ₹300 / crore on buy side
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        ""
      )}

      <h1 className="text-2xl text-center mt-8"><a href="#" className="zerodha-blue">Calculate your costs upfront</a> using our brokerage calculator</h1>
    </div>
  );
}
