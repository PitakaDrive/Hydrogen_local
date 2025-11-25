import { Link } from 'react-router';

export function LifestyleBannerSection() {
    return (
        <section className="shopify-section section">
            <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
                <div className="w-full mx-auto max-w-screen-full">
                    <div className="space-y-4 sm:space-y-6 lg:space-y-7 xl:space-y-8 mb-8 lg:mb-10 xl:mb-12">
                        <h2 className="text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none pb-3.5 sm:pb-4 xl:pb-5 border-b border-grey">
                            风尚随行，保持格调
                        </h2>
                        <p className="w-full text-size-12 sm:text-size-14 xl:text-size-16 font-light text-grey">
                            拥有全系列配件，保持风格统一。<br />
                            用PITAKA经典浮织纹理装点日常，或作为礼物赠予特别的人。
                        </p>
                    </div>
                    <div className="w-full relative">
                        <div className="absolute z-10 inset-y-0 px-4 py-7 sm:px-8 sm:py-10 lg:px-12 md:flex items-center">
                            <div className="space-y-5 sm:space-y-8 lg:space-y-10">
                                <h3 className="text-size-24 xs:text-size-28 sm:text-size-32 lg:text-size-40 xl:text-size-48 leading-none text-white">
                                    日落系列, <br />
                                    装饰你的生活
                                </h3>
                                <Link
                                    to="/collections/moment-sunset"
                                    className="block w-max text-size-12 xs:text-size-14 sm:text-size-16 lg:text-size-20 xl:text-size-24 leading-none font-light py-1.5 sm:py-2 lg:py-2.5 px-4 sm:px-6 lg:px-8 bg-yellow rounded-full text-black"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    了解更多
                                </Link>
                            </div>
                        </div>
                        <div className="w-full h-full">
                            <picture>
                                <source srcSet="index-custom-section10.webp" media="(min-width: 1024px)" />
                                <img
                                    src="index-custom-section10-s.webp"
                                    alt="Lifestyle Banner"
                                    width="1792"
                                    height="650"
                                    className="block w-full h-auto object-cover"
                                    loading="lazy"
                                />
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}