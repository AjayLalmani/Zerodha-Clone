import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import OpenAccount from "../OpenAccount"

export default function Products() {
  return (
    <div>
      <Hero />
      <LeftSection
        title="Kite"
        paragraph="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        imgUrl="../../../media/images/kite.png"
        tagOne="Try demo →"
        tagTwo="Learn More  →"
        demoUrl="https://kite-demo.zerodha.com/dashboard"
        learnMoreUrl="https://zerodha.com/products/kite"
        playUrl="https://play.google.com/store/apps/details?id=com.zerodha.kite3"
        appStoreUrl="https://apps.apple.com/in/app/zerodha-kite-trade-invest/id1449453802"
      />
      <RightSection
        title="Console"
        paragraph="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        imgUrl="../../../media/images/console.png"
        tagOne="Learn more →"
        demoUrl=""
        learnMoreUrl=""
        playUrl=""
        appStoreUrl=""
      />
      <LeftSection
        title="Coin"
        paragraph="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        imgUrl="../../../media/images/coin.png"
        tagOne="Coin →"
        demoUrl=""
        learnMoreUrl=""
        playUrl=""
        appStoreUrl=""
      />
      <RightSection
        title="Kite Connect API"
        paragraph="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        imgUrl="../../../media/images/kiteconnect.png"
        tagOne="Learn more →"
        demoUrl=""
        learnMoreUrl=""
        playUrl=""
        appStoreUrl=""
      />

      <LeftSection
        title="Varsity mobile"
        paragraph="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        imgUrl="../../../media/images/varsity.png"
        demoUrl=""
        learnMoreUrl=""
        playUrl=""
        appStoreUrl=""
      />
      <Universe />

      <OpenAccount/>
    </div>
  );
}
