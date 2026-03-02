export default function Team() {
  return (
    <div className=" px-10 text-2xl font-medium mt-35">
      <h1 className="text-center -">People</h1>
      <div className="xl:px-75 md:grid md:grid-cols-3 md:gap-15 mt-20">
        <div className="md:col-start-1 md:col-span-1 ">
          <div className="text-center w-70 m-auto">
            <img
              className="h-70 rounded-full"
              src="../../../media/images/nithinKamath.jpg"
              alt=""
            />
            <p className="text-base mt-4">Nithin Kamath</p>
            <p className="text-xs mt-3">Founder, CEO</p>
          </div>
        </div>

        <div className="md:col-start-2 md:col-span-2">
          <p className="text-base/8 mt-12 md:mt-0">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p className="text-base/8 mt-6">
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>

          <p className="text-base/8 mt-6">Playing basketball is his zen.</p>
          <p className="text-base/8 mt-6">
            Connect on Homepage / TradingQnA / Twitter
          </p>
        </div>
      </div>

      <div className="xl:px-60 mt-35 mb-30">
        <div className="md:grid md:grid-cols-3 md:gap-30">
          <div className="md:col-start-1 md:col-span-1">
            <div className="text-center w-70 m-auto mt-10 md:mt-0">
              <img
                className="h-65 rounded-full"
                src="../../../media/images/Nikhil.jpg"
                alt=""
              />
              <p className="text-base mt-4">Nikhil Kamath</p>
              <p className="text-xs mt-3">Co-founder & CFO</p>
            </div>
          </div>
          <div className="md:col-start-2 md:col-span-1">
            <div className="text-center w-70 m-auto mt-10 md:mt-0">
              <img
                className="h-65 rounded-full"
                src="../../../media/images/Kailash.jpg"
                alt=""
              />
              <p className="text-base mt-4">Dr. Kailash Nadh</p>
              <p className="text-xs mt-3">CTO</p>
            </div>
          </div>
          <div className="md:col-start-3 md:col-span-1">
            <div className="text-center w-70 m-auto mt-10 md:mt-0">
              <img
                className="h-70 rounded-full"
                src="../../../media/images/Venu.jpg"
                alt=""
              />
              <p className="text-base mt-4">Venu Madhav</p>
              <p className="text-xs mt-3">COO</p>
            </div>
          </div>
          <div className="md:col-start-1 md:col-span-1">
            <div className="text-center w-70 m-auto mt-10 md:mt-0">
              <img
                className="h-70 rounded-full"
                src="../../../media/images/Seema.jpg"
                alt=""
              />
              <p className="text-base mt-4">Seema Patil</p>
              <p className="text-xs mt-3">Director</p>
            </div>
          </div>
          <div className="md:col-start-2 md:col-span-1">
            <div className="text-center w-70 m-auto mt-10 md:mt-0">
              <img
                className="h-70 rounded-full"
                src="../../../media/images/karthik.jpg"
                alt=""
              />
              <p className="text-base mt-4">Karthik Rangappa</p>
              <p className="text-xs mt-3">Chief of Education</p>
            </div>
          </div>
          <div className="md:col-start-3 md:col-span-1">
            <div className="text-center w-70 m-auto mt-10 md:mt-0">
              <img
                className="h-70 rounded-full"
                src="../../../media/images/Austin.jpg"
                alt=""
              />
              <p className="text-base mt-4">Austin Prakesh</p>
              <p className="text-xs mt-3">Director Strategy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
