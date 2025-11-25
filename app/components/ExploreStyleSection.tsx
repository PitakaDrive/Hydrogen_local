import { useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Scrollbar } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/scrollbar';

const SLIDES = [
    {
        title: <>基础系列<br />PTK老花</>,
        desc: "金绿 | 金红 | 黑蓝",
        link: "/collections/ptk-series",
        btn: "发现",
        img: "index-custom-section9-1.webp"
    },
    {
        title: <>联名系列<br />PITAKA x 重塑雕像的权利</>,
        desc: "重塑 | 新生",
        link: "/collections/collaboration-re-tros",
        btn: "发现",
        img: "index-custom-section9-2.webp"
    },
    {
        title: <>联名系列<br />PITAKA x 白羊座 x 问题不大</>,
        desc: "外星人 | 问题不大 | 信用卡",
        link: "/collections/collaboration-aries",
        btn: "发现",
        img: "index-custom-section9-3.webp"
    },
    {
        title: <>时刻系列<br />日落 · 月升</>,
        desc: "日落",
        link: "/collections/moment-sunset",
        btn: "发现",
        img: "index-custom-section9-4.webp"
    },
    {
        title: <>时刻系列<br />日落 · 月升</>,
        desc: "月升",
        link: "/collections/moment-moonrise",
        btn: "发现",
        img: "index-custom-section9-5.webp"
    },
    {
        title: <>时刻系列<br />山与星河</>,
        desc: "山",
        link: "/collections/moment-over-the-horizon",
        btn: "发现",
        img: "index-custom-section9-6.webp"
    },
    {
        title: <>时刻系列<br />山与星河</>,
        desc: "星河",
        link: "/collections/moment-milky-way-galaxy",
        btn: "发现",
        img: "index-custom-section9-7.webp"
    }
];

export function ExploreStyleSection() {
    // Use state for refs to ensure Swiper picks up the elements after render
    const [prevEl, setPrevEl] = useState<HTMLElement | null>(null);
    const [nextEl, setNextEl] = useState<HTMLElement | null>(null);
    const [scrollbarEl, setScrollbarEl] = useState<HTMLElement | null>(null);

    return (
        <section className="shopify-section section">
            <div className="custom-section9-index px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
                <div className="w-full mx-auto max-w-screen-full">
                    {/* Header Section */}
                    <div className="space-y-4 sm:space-y-6 lg:space-y-7 xl:space-y-8 mb-8 lg:mb-10 xl:mb-12">
                        <h2 className="text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none pb-3.5 sm:pb-4 xl:pb-5 border-b border-grey">
                            探索风格
                        </h2>
                        <div className="flex item-center justify-between">
                            <p className="w-full text-size-12 sm:text-size-14 xl:text-size-16 font-light text-grey">
                                浮织工艺，将防护性与优雅品位融合。<br />
                                甄选高品质芳纶纤维，每一件产品都兼具流畅的设计与细腻触感——轻盈、舒适，经久耐用。
                            </p>
                            
                            {/* Navigation Buttons (External) */}
                            <div className="flex-shrink-0 w-max flex justify-end space-x-2.5 sm:space-x-4">
                                <div 
                                    ref={setPrevEl} 
                                    className="cursor-pointer opacity-40 hover:opacity-100 transition-opacity w-6 h-6 sm:w-12 sm:h-12 flex items-center justify-center"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" className="block w-full h-full">
                                        <g><ellipse cx="24.5" cy="24.5" rx="24" ry="24" fillOpacity="0" strokeOpacity="1" stroke="#000" fill="none" strokeWidth="1" /></g>
                                        <g><path d="M21.22492445776367,24.500000686645507L27.30465045776367,18.382455686645507L26.595350457763672,17.67754568664551L19.815076457763674,24.500000686645507L26.595350457763672,31.32250068664551L27.30465045776367,30.617500686645506L21.22492445776367,24.500000686645507Z" fillRule="evenodd" fill="#000" fillOpacity="1" /></g>
                                    </svg>
                                </div>
                                <div 
                                    ref={setNextEl} 
                                    className="cursor-pointer opacity-40 hover:opacity-100 transition-opacity w-6 h-6 sm:w-12 sm:h-12 flex items-center justify-center"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" className="block w-full h-full">
                                        <g><ellipse cx="24.5" cy="24.5" rx="24" ry="24" fillOpacity="0" strokeOpacity="1" stroke="#000" fill="none" strokeWidth="1" /></g>
                                        <g><path d="M29.174383051757815,24.500000686645507L22.40492505175781,17.67782168664551L21.695081051757814,18.382179686645507L27.765623051757814,24.500000686645507L21.695081051757814,30.61780068664551L22.40492505175781,31.32220068664551L29.174383051757815,24.500000686645507Z" fillRule="evenodd" fill="#000" fillOpacity="1" /></g>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Swiper Slider */}
                    <Swiper
                        modules={[Navigation, Scrollbar]}
                        spaceBetween={8}
                        slidesPerView={1}
                        navigation={{ prevEl, nextEl }}
                        // Connect the external scrollbar element here
                        scrollbar={{ el: scrollbarEl, draggable: true, hide: false }}
                        breakpoints={{
                            768: { slidesPerView: 1.3, spaceBetween: 20 },
                            1024: { slidesPerView: 2, spaceBetween: 20 },
                            1280: { slidesPerView: 2.2, spaceBetween: 20 },
                            1440: { slidesPerView: 2.2, spaceBetween: 24 },
                            1920: { slidesPerView: 2.5, spaceBetween: 32 },
                        }}
                        className="w-full"
                    >
                        {SLIDES.map((slide, index) => (
                            <SwiperSlide key={index} className="text-white relative group">
                                <div className="absolute inset-0 px-5 py-7 sm:px-7 sm:py-10 lg:py-14 lg:px-8 xl:py-16 flex flex-col justify-between z-10">
                                    <div className="md:space-y-4">
                                        <h3 className="text-size-24 xl:text-size-28 leading-tight">
                                            {slide.title}
                                        </h3>
                                        <p className="hidden md:block text-size-14 xl:text-size-16 font-light">
                                            {slide.desc}
                                        </p>
                                    </div>
                                    <Link
                                        to={slide.link}
                                        className="block w-max text-size-12 xs:text-size-14 sm:text-size-16 lg:text-size-20 xl:text-size-24 leading-none font-light py-1.5 sm:py-2 lg:py-2.5 px-4 sm:px-6 lg:px-8 bg-yellow rounded-full text-black"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {slide.btn}
                                    </Link>
                                </div>
                                <Link to={slide.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                                    <img
                                        src={slide.img}
                                        alt="PITAKA"
                                        width="728"
                                        height="650"
                                        className="block w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* External Scrollbar Container */}
                    {/* This replicates the legacy CSS: static position, margin-top, and hidden on desktops (lg:hidden) */}
                    <div 
                        ref={setScrollbarEl} 
                        className="swiper-scrollbar mt-5 w-full relative h-1 bg-grey/20 lg:hidden"
                    ></div>
                </div>
            </div>
        </section>
    );
}