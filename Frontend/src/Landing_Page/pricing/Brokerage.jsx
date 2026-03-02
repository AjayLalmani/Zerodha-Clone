export default function Brockerage() {
  return (
    <div className="md:grid md:grid-cols-3 md:gap-10 text-center lg:px-50">
      <div className="md:col-start-1 md:col-span-1">
        <img
          className="h-50 m-auto"
          src="../../../media/images/pricing0.svg"
          alt="pricing0"
        />
        <h1 className="text-3xl font-medium">Free equity delivery</h1>
        <p className="text-gray-600 mt-4">
          All equity delivery investments (NSE, BSE), <br /> are absolutely free
          — ₹ 0 brokerage.
        </p>
      </div>

      <div className="md:col-start-2 md:col-span-1">
        <img
          className="h-50 m-auto"
          src="../../../media/images/intradayTrades.svg"
          alt="pricing0"
        />
        <h1 className="text-3xl font-medium">Intraday and F&O trades</h1>
        <p className="text-gray-600 mt-4">
          Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday
          trades across equity, currency, and commodity trades. Flat ₹20 on all
          option trades.
        </p>
      </div>

      <div className="md:col-start-3 md:col-span-1">
        <img
          className="h-50 m-auto"
          src="../../../media/images/pricing0.svg"
          alt="pricing0"
        />
        <h1 className="text-3xl font-medium">Free equity delivery</h1>
        <p className="text-gray-600 mt-4">
          All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.
        </p>
      </div>
    </div>
  );
}
