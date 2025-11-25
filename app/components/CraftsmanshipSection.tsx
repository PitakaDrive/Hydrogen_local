import { useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const CRAFT_SLIDES = [
    {
        title: "Cadmyra™",
        desc: "既刚又韧，让芳纶面料如普通织物般柔软，甚至可缝纫。",
        link: "/pages/about-us?slide=innovation&section=pitalab_cadmyra",
        img: "index-custom-section6-1.webp"
    },
    {
        title: "PitaTap™",
        desc: "保护相机按键，轻快抓拍当下。",
        link: "/pages/about-us?slide=innovation&section=pitalab_pitatap",
        img: "index-custom-section6-2.webp"
    },
    {
        title: "SlimBoard™",
        desc: <>突破性磁铁覆膜工艺，让磁吸圈如琥珀般看得见摸不着。<br />让手机壳更轻、更薄，更环保。</>,
        link: "/pages/about-us?slide=innovation&section=pitalab_slimboard",
        img: "index-custom-section6-3.webp"
    }
];

export function CraftsmanshipSection() {
    const [prevEl, setPrevEl] = useState<HTMLElement | null>(null);
    const [nextEl, setNextEl] = useState<HTMLElement | null>(null);

    return (
        <section className="shopify-section section">
             <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
                <div className="w-full mx-auto max-w-screen-full">
                    <div className="space-y-4 sm:space-y-6 lg:space-y-7 xl:space-y-8">
                        <h2 className="text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none pb-3.5 sm:pb-4 xl:pb-5 border-b border-grey">
                            工艺与技术
                        </h2>
                        <p className="text-size-12 sm:text-size-14 xl:text-size-16 font-light text-grey">
                            PITAKA 积累了充足的经验，并以此为基础，<br className="hidden sm:block" />
                            不断开发和改进工艺。PITAKA享受攻克难点的乐趣，<br className="hidden sm:block" />
                            也在其中留下了先进的技术资产。
                        </p>
                    </div>
                    {/* Mobile Navigation */}
                    <div className="flex justify-end space-x-2.5 sm:hidden my-4">
                        <div ref={(node) => setPrevEl(node)} className="cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="49" height="49" viewBox="0 0 49 49" className="block w-6 h-6">
                                <g><ellipse cx="24.5" cy="24.5" rx="24" ry="24" fill="none" stroke="#000" /></g>
                                <path d="M21.22 24.5L27.3 18.38L26.6 17.68L19.82 24.5L26.6 31.32L27.3 30.62L21.22 24.5Z" fill="#000" />
                            </svg>
                        </div>
                        <div ref={(node) => setNextEl(node)} className="cursor-pointer">
                             <svg xmlns="http://www.w3.org/2000/svg" width="49" height="49" viewBox="0 0 49 49" className="block w-6 h-6">
                                <g><ellipse cx="24.5" cy="24.5" rx="24" ry="24" fill="none" stroke="#000" /></g>
                                <path d="M29.17 24.5L22.4 17.68L21.7 18.38L27.77 24.5L21.7 30.62L22.4 31.32L29.17 24.5Z" fill="#000" />
                            </svg>
                        </div>
                    </div>

                    <div className="w-full sm:pt-8 lg:pt-10 xl:pt-12">
                        <Swiper
                             modules={[Navigation]}
                             slidesPerView={2.1}
                             spaceBetween={12}
                             navigation={{ prevEl, nextEl }}
                             breakpoints={{
                                 768: { slidesPerView: 3, spaceBetween: 20 },
                                 1440: { slidesPerView: 3, spaceBetween: 24 },
                                 1920: { slidesPerView: 3, spaceBetween: 32 },
                             }}
                        >
                            {CRAFT_SLIDES.map((slide, i) => (
                                <SwiperSlide key={i}>
                                    {/* Using function child pattern in SwiperSlide to get active state if needed, or just CSS */}
                                    <Link to={slide.link} target="_blank" rel="noopener noreferrer">
                                        <img src={slide.img} width="456" height="456" alt="PITAKA" className="block w-full" loading="lazy" />
                                        <div className="slide-content md:border-t md:pt-4 lg:pt-6 mt-4 sm:mt-6 transition-opacity duration-300 opacity-100">
                                            <h3 className="text-size-14 sm:text-size-18 lg:text-size-20 xl:text-size-24 mb-1.5 sm:mb-2.5">
                                                {slide.title}
                                            </h3>
                                            <p className="text-size-12 sm:text-size-14 xl:text-size-16 font-light text-grey">
                                                {slide.desc}
                                            </p>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}