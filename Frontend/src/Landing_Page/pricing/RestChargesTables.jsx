export default function RestChargesTables() {
  return (
    <div className="lg:px-50 px-5 mt-15">
      <h1 className="text-2xl font-medium">Charges for account opening</h1>
      <div className="overflow-x-auto mt-4">
        <table className="border w-full border-gray-300 text-sm text-left">
          <thead className="border-y border-gray-200">
            <tr>
              <th className="mx-8 px-3 py-3">Type of account</th>
              <th className="mx-8 px-3 py-3">Charges</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-y border-gray-200">
              <td className="w-220 py-3 px-3.5">Online account</td>
              <td className="w-45 py-3 px-3.5">Free</td>
            </tr>

            <tr className="border-y border-gray-200 bg-gray-50">
              <td className="w-45 py-3 px-3.5">Offline account</td>
              <td className="w-45 py-3 px-3.5">Free</td>
            </tr>

            <tr className="border-y border-gray-200">
              <td className="w-45 py-3 px-3.5">NRI account (offline only)</td>
              <td className="w-45 py-3 px-3.5">₹ 500</td>
            </tr>

            <tr className="border-y border-gray-200 bg-gray-50">
              <td className="w-45 py-3 px-3.5">
                Partnership, LLP, HUF, or Corporate accounts (offline only)
              </td>
              <td className="w-45 py-3 px-3.5">₹ 500</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h1 className="text-2xl font-medium mt-15">
        Demat AMC (Annual Maintenance Charge)
      </h1>
      <div className="overflow-x-auto mt-4">
        <table className="border w-full border-gray-300 text-sm text-left">
          <thead className="border-y border-gray-200">
            <tr>
              <th className="mx-8 px-3 py-3">Value of holdings</th>
              <th className="mx-8 px-3 py-3">AMC</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-y border-gray-200">
              <td className="w-150 py-3 px-3.5">Up to ₹4 lakh</td>
              <td className="w-45 py-3 px-3.5">Free</td>
            </tr>

            <tr className="border-y border-gray-200 bg-gray-50">
              <td className="w-45 py-3 px-3.5">₹4 lakh - ₹10 lakh</td>
              <td className="w-45 py-3 px-3.5">
                {" "}
                ₹ 100 per year, charged quarterly*
              </td>
            </tr>

            <tr className="border-y border-gray-200">
              <td className="w-45 py-3 px-3.5">Above ₹10 lakh</td>
              <td className="w-45 py-3 px-3.5">
                ₹ 300 per year, charged quarterly
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs mt-2">
        * Lower AMC is applicable only if the account qualifies as a Basic
        Services Demat Account (BSDA). BSDA account holders cannot hold more
        than one demat account. To learn more about BSDA, click here.
      </p>

      <h1 className="text-2xl font-medium mt-15">
        Charges for optional value added services
      </h1>
      <div className="overflow-x-auto mt-4">
        <table className="border w-full border-gray-300 text-sm text-left">
          <thead className="border-y border-gray-200">
            <tr>
              <th className="mx-8 px-3 py-3">Service</th>
              <th className="mx-8 px-3 py-3">Billing Frquency</th>
              <th className="mx-8 px-3 py-3">Charges</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-y border-gray-200">
              <td className="w-45 py-3 px-3.5">Tickertape</td>
              <td className="w-45 py-3 px-3.5">Monthly / Annual</td>
              <td className="w-45 py-3 px-3.5">Free: 0 | Pro: 249/2399</td>
            </tr>

            <tr className="border-y border-gray-200 bg-gray-50">
              <td className="w-45 py-3 px-3.5">Smallcase</td>
              <td className="w-45 py-3 px-3.5">Per transaction</td>
              <td className="w-45 py-3 px-3.5">
                Buy & Invest More: 100 | SIP: 10
              </td>
            </tr>

            <tr className="border-y border-gray-200">
              <td className="w-45 py-3 px-3.5">Kite Connect</td>
              <td className="w-45 py-3 px-3.5">Monthly</td>
              <td className="w-45 py-3 px-3.5">Connect: 500 | Personal: Free</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
