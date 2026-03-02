export default function Hero() {
  return (
    <div>
      <h1 className="text-2xl font-medium text-center p-10 md:p-30">
        We pioneered the discount broking model in India. <br /> Now, we are
        breaking ground with our technology.
      </h1>

      <div className="px-10 xl:px-70 md:grid md:grid-cols-2 md:gap-15 pt-25 border-t-2 border-gray-100">
        <div className="md:col-start-1 md:col-span-1">
          <p className="text-base/8">
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier.
          </p>
          <p className="mt-6 text-base/8">
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>
          <p className="mt-6 text-base/8">
            Over 1.6+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </p>
        </div>

        <div className="md:col-start-2 md:col-span-1">
          <p className="mt-6 md:mt-0 text-base/8">
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p className="mt-6 text-base/8">
            Rainmatter, our fintech fund and incubator, has invested in several
            fintech startups with the goal of growing the Indian capital
            markets.
          </p>
          <p className="mt-6 text-base/8">
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our blog or see what the media is saying about
            us or learn more about our business and product philosophies.
          </p>
        </div>
      </div>
    </div>
  );
}
