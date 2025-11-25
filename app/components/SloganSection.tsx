import {Link} from 'react-router';

const SLOGAN_TEXT = "科技与时尚的融合";
const SLOGAN_DESC = "在 PITAKA，我们以高性能纤维编织日常必需品，融入最前沿的科技。PITAKA 带来的不仅是高效，更是一种独特的风格。";
const SLOGAN_BTN = "探索更多";
const SLOGAN_LINK = "/pages/about-us";
const BTN_CLASS = 'block w-max mx-auto text-xs sm:text-sm xl:text-base leading-none py-1.5 px-3 sm:px-5 lg:px-6 xl:px-7 border rounded-full';

export function SloganSection() {
  return (
    <section className="shopify-section section">
        <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-8 sm:pt-10 md:pt-12 xl:pt-16 pb-9 sm:pb-12 md:pb-16 xl:pb-20">
            <div className="w-full mx-auto max-w-screen-full">
                <div className="w-11/12 sm:w-3/4 md:w-max mx-auto text-center space-y-8">
                    <div className="space-y-4 sm:space-y-5 lg:space-y-6 xl:space-y-7">
                        <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-none">
                            {SLOGAN_TEXT}
                        </h2>
                        <p className="text-xs sm:text-sm xl:text-base font-light text-grey">
                            {SLOGAN_DESC}
                        </p>
                    </div>
                    <Link to={SLOGAN_LINK} className={BTN_CLASS}>
                        {SLOGAN_BTN}
                    </Link>
                </div>
            </div>
        </div>
    </section>
  );
}