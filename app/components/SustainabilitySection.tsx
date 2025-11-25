import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export function SustainabilitySection() {
    return (
        <section className="shopify-section section">
            <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
                <div className="w-full mx-auto max-w-screen-full">
                    <div className="space-y-4 sm:space-y-6 lg:space-y-7 xl:space-y-8 mb-8 lg:mb-10 xl:mb-12">
                        <h2 className="text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none pb-3.5 sm:pb-4 xl:pb-5 border-b border-grey">
                            环保可持续
                        </h2>
                        <p className="w-full text-size-12 sm:text-size-14 xl:text-size-16 font-light text-grey">
                            PITAKA坚持使用耐用性新材料和可降解环保材料，确保产品长久使用同时，减少对环境的影响。<br className="hidden sm:block" />
                            2027年，我们将全面建成“内循环+外循环”的可持续生产、开发、回收体系，将环保理念贯彻到底。
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-x-6 xl:gap-x-8">
                        <div className="col-span-1 md:col-span-2 relative">
                            <Swiper
                                modules={[Pagination, Autoplay]}
                                autoplay={{ delay: 3000 }}
                                spaceBetween={8}
                                pagination={{ clickable: true }}
                                className="w-full h-full"
                            >
                                <SwiperSlide className="relative">
                                    <div className="absolute z-10 inset-0 px-4 py-7 sm:px-8 sm:py-10 lg:px-12 flex items-center justify-center">
                                        <h3 className="w-max text-size-14 xs:text-size-16 sm:text-size-20 md:text-size-32 lg:text-size-40 xl:text-size-48 font-thin text-white">
                                            <span className="font-normal">Pita</span>Care
                                        </h3>
                                    </div>
                                    <img src="index-custom-section11-1.webp" alt="" width="1184" height="650" className="block w-full h-full object-cover bg-grey" loading="lazy" />
                                </SwiperSlide>
                                <SwiperSlide>
                                     <img src="index-custom-section11-2.webp" alt="" width="1184" height="650" className="block w-full h-full object-cover bg-grey" loading="lazy" />
                                </SwiperSlide>
                                <SwiperSlide className="relative">
                                    <div className="absolute z-10 inset-0 px-4 py-7 sm:px-8 sm:py-10 lg:px-12 flex items-center justify-center text-center">
                                        <h3 className="w-max text-size-14 xs:text-size-16 sm:text-size-20 md:text-size-32 lg:text-size-40 xl:text-size-48 font-thin text-white">
                                            <span className="md:text-size-16 lg:text-size-20 xl:text-size-24">With each production cycle,</span> 80%
                                            <span className="md:text-size-16 lg:text-size-20 xl:text-size-24">of the water is reused.</span>
                                        </h3>
                                    </div>
                                    <img src="index-custom-section11-3.webp" alt="" width="1184" height="650" className="block w-full h-full object-cover bg-grey" loading="lazy" />
                                </SwiperSlide>
                            </Swiper>
                        </div>
                        {/* Right Side List */}
                        <div className="col-span-1 flex justify-end text-size-12 xs:text-size-14 sm:text-size-16 lg:text-size-20 xl:text-size-24 leading-none">
                            <div className="w-full md:w-11/12 lg:w-9/10 space-y-4 sm:space-y-8 md:space-y-10 lg:space-y-12 xl:space-y-16">
                                {[
                                    { id: '01', text: '可持续生产工艺', link: 'sustainable_process' },
                                    { id: '02', text: '100%可降解包装', link: 'bagasse_package_box' },
                                    { id: '03', text: '可持续生态伙伴', link: 'sustainable_partner' }
                                ].map((item) => (
                                    <Link to={`/pages/about-us?slide=lightness&section=${item.link}`} key={item.id} target="_blank" className="flex justify-between items-center py-4 border-t border-grey/30">
                                        <h3 className="w-max">{item.id} {item.text}</h3>
                                        <span className="block w-4 sm:w-5 lg:w-6 transform -rotate-90">
                                            <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#8A8884" className="block w-full h-full">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5" />
                                            </svg>
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}