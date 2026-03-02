export default function LeftSection({title, paragraph, imgUrl, tagOne, tagTwo, demoUrl, learnMoreUrl, playUrl, appStoreUrl}){
    return(
        <div className="md:grid md:grid-cols-3 mt-10 px-10 lg:px-50 md:gap-20 mb:10">
            <div className="md:col-start-1 md:col-span-2">
                <img src={imgUrl} alt="" />
            </div>

            <div className="md:col-start-3 md:col-span-1">
                <h1 className="text-2xl font-medium mt-12 opacity-80">{title}</h1>
                <p className="mt-3 text-base/8 opacity-70 mb-6">{paragraph}</p>
                <a className="cursor-pointer text-[#387ed1] hover:text-[#224674]" href={demoUrl}>{tagOne}</a>
                <a className="cursor-pointer text-[#387ed1] hover:text-[#224674] ml-15" href={learnMoreUrl}>{tagTwo}</a>
                <div className="flex mt-4">
                <a className="cursor-pointer " href={playUrl}><img src="../../../media/images/googlePlayBadge.svg" alt="googleplay logo" /></a>
                <a className="cursor-pointer ml-3" href={appStoreUrl}><img src="../../../media/images/appstoreBadge.svg" alt="googleplay logo" /></a>
                </div>
            </div>
        </div>
    )
}