'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import indexSlideShow from '~/styles/index-slideshow.css?url';
const slides = [
    {
        HEADER: "Incrediblely Slim & Light",
        SUBHEADER: "For Google Pixel 10 Series",
        LINK: "/collections/google-pixel-10-series",
        BUTTON_TEXT: "Shop Now",
        IMAGE: "index-slider-google-pixel10.webp",
        IMAGE_S: "index-slider-google-pixel10-s.webp",
        IMAGE_ALT: "PITAKA",
    },
    {
        HEADER: "Perfectly matched. In any case.",
        SUBHEADER: "For Samsung Galaxy Z Fold7/Flip7",
        LINK: "/collections/samsung-galaxy-z-fold7-cases",
        BUTTON_TEXT: "Shop Now",
        IMAGE: "index-slider-fold7-flip7.webp",
        IMAGE_S: "index-slider-fold7-flip7-s.webp",
        IMAGE_ALT: "PITAKA",
    },
    {
        HEADER: "Toughness, Timeless",
        SUBHEADER: "All-New Magnetic Woven Wallet",
        LINK: "/products/magsafe-woven-wallet",
        BUTTON_TEXT: "Shop Now",
        IMAGE: "index-slider-magsafe-wallet.webp",
        IMAGE_S: "index-slider-magsafe-wallet-s.webp",
        IMAGE_ALT: "PITAKA",
    },
    {
        HEADER: "Click. Access. More Than Fast.",
        SUBHEADER: "PinButton Case for Samsung Galaxy S25 Ultra",
        LINK: "/products/pinbutton-phone-cases",
        BUTTON_TEXT: "Shop Now",
        IMAGE: "index-slider-pinbutton-s25.webp",
        IMAGE_S: "index-slider-pinbutton-s25-s.webp",
        IMAGE_ALT: "PITAKA",
    }
];
const BTN_CLASS = 'w-max block text-size-12 xs:text-size-14 sm:text-size-16 xl:text-size-24 leading-none py-1 sm:py-1.5 lg:py-2 xl:py-2.5 px-3.5 sm:px-5 lg:px-6 xl:px-8 rounded-full bg-yellow';
const HEADLINE_CLASS = 'swiper-no-swiping text-size-24 xs:text-size-28 sm:text-size-32 md:text-size-36 lg:text-size-40 xl:text-size-48 leading-none mb-2 sm:mb-4';
const SUBHEADLINE_CLASS = 'swiper-no-swiping text-size-14 xs:text-size-16 sm:text-size-18 lg:text-size-20 xl:text-size-24 font-light sm:mb-6 xl:mb-8';
const OUTDIV_CLASS = 'absolute inset-0 px-4 sm:px-6 lg:px-8 xl:px-9 pb-6 pt-4 sm:pb-10 sm:pt-6 md:py-0';
const INNERDIV_CLASS = 'w-full max-w-screen-full mx-auto md:px-6 lg:px-10 xl:px-0 h-full flex flex-col justify-between sm:justify-start md:justify-center';
const IMAGE_CLASS = 'block w-full h-full object-cover lazyloaded';

import {Link} from 'react-router';
export function SwiperSection() {
  return (
    <section className="shopify-section slideshow-index">
        <link rel="stylesheet" href={indexSlideShow}></link>
        <div className="w-full mx-auto max-w-screen-4xl px-6 sm:px-10 lg:px-12 xl:px-16" id="Slider-template--17730103509062__slideshow">
            <div className="aspect-w-3 aspect-h-4 sm:aspect-w-5 sm:aspect-h-6 md:aspect-h-2 lg:aspect-w-8 lg:aspect-h-3 xl:aspect-w-11 xl:aspect-h-4">
                <div className="w-full h-full">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000 }}
                        className="swiper hero-slider w-full h-full"
                        id="swiper_index_hero"
                    >
                        {slides.map((slide, i) => (
                            <SwiperSlide key={i}>
                            <div className="swiper-slide">
                                <div className={OUTDIV_CLASS}>
                                <div className={INNERDIV_CLASS}>
                                    <div className="w-max max-w-full">
                                    <h2 className={HEADLINE_CLASS}>{slide.HEADER}</h2>
                                    <h3 className={SUBHEADLINE_CLASS}>{slide.SUBHEADER}</h3>
                                    </div>

                                    <Link
                                        to={slide.LINK}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={BTN_CLASS}
                                        >
                                        {slide.BUTTON_TEXT}
                                    </Link>
                                </div>
                                </div>

                                <picture>
                                    <source srcSet={slide.IMAGE} media="(min-width: 1024px)" />
                                    <img
                                        src={slide.IMAGE_S}
                                        alt={slide.IMAGE_ALT}
                                        className={IMAGE_CLASS}
                                    />
                                </picture>
                            </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </div>
    </section>
  );
}