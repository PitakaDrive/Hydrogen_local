import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';

// ... [Keep the TABS data and ProductCard component exactly the same as before] ...

const TABS = [
    // ... same data ...
    {
        id: 'best-seller',
        title: "热卖单品",
        products: [
            {
                handle: "sunset-moonrise-phone-cases",
                variantId: "43625602121798",
                title: "Moonrise",
                subtitle: "Galaxy Z Fold7",
                tag: "Ultra-Slim Case",
                image: "iPhone17-Pro-xmas-blue_d447d742-c0fc-4f30-9bf2-5b76c3f4f63c_500x500.webp"
            },
            {
                handle: "sunset-moonrise-phone-cases",
                variantId: "43517315678278",
                title: "Sunset",
                subtitle: "iPhone 16 Pro Max",
                tag: "Aramid UltraGuard Case",
                image: "iPhone17-Pro-xmas-red-2_3a147a48-1a5e-44b2-a955-b3b305f68ba2_500x500.webp"
            },
            {
                handle: "pinbutton-phone-cases",
                variantId: "43618850013254",
                title: "Black/Grey (Plain)",
                subtitle: "Galaxy S25 Ultra",
                tag: "PinButton Case",
                image: "iPhone17pro-blue-slim-2_22ab1254-a2a3-4007-a7be-786a5be5369f_500x500.webp"
            },
            {
                handle: "sunset-moonrise-phone-cases",
                variantId: "43517308403782",
                title: "Sunset (PitaTap™)",
                subtitle: "iPhone 16 Pro Max",
                tag: "Ultra-Slim Case",
                image: "AirPodsPro3-Sunset-3_500x500.webp"
            }
        ]
    },
    {
        id: 'new-arrivals',
        title: "新品上新",
        products: [
            {
                handle: "sunset-moonrise-phone-cases",
                variantId: "43625602121798",
                title: "Moonrise",
                subtitle: "Galaxy Z Fold7",
                tag: "Ultra-Slim Case",
                image: "iPhone17pro-black-slim_d58738f0-dd6e-4260-ba63-3ae2e2291107_500x500.webp"
            },
            {
                handle: "sunset-moonrise-phone-cases",
                variantId: "43625602187334",
                title: "Moonrise",
                subtitle: "Galaxy Z Flip7",
                tag: "Ultra-Slim Case",
                image: "iPhone17pro-sunset-proguard_dc3c9982-a535-4068-91af-71392f53dd00_500x500.webp"
            },
            {
                handle: "magsafe-woven-wallet",
                variantId: "42349720207430",
                title: "Moonrise",
                subtitle: "Magnetic Woven Wallet",
                tag: "",
                image: "iPhone17air-moonrise-slim_04aa434c-28ff-453e-a5c8-9708ed4f9d38_500x500.webp"
            },
            {
                handle: "aramid-fiber-magnetic-power-bank",
                variantId: "42292916748358",
                title: "Moonrise",
                subtitle: "Aramid Fiber Magnetic Power Bank",
                tag: "",
                image: "iPhone17pro-over-slim_63d5f24a-84c6-44c1-86a6-bf5d33617c53_500x500.webp"
            }
        ]
    }
];

function ProductCard({ product }: { product: typeof TABS[0]['products'][0] }) {
    return (
        <div className="w-full h-full flex flex-col rounded overflow-hidden relative group">
            <div className="bg-grey-200 bg-opacity-40 aspect-w-5 aspect-h-6 relative">
                <div className="w-full h-full flex flex-col justify-center items-center">
                    <Link to={`/products/${product.handle}?variant=${product.variantId}`} target="_blank">
                        <div className="cursor-pointer transform transition-transform duration-500 hover:scale-105">
                            <img
                                src={product.image}
                                width="500"
                                height="500"
                                alt={`${product.subtitle} / ${product.title}`}
                                className="block w-full h-full object-contain"
                                loading="lazy"
                            />
                        </div>
                    </Link>
                </div>
            </div>
            
            <div className="my-3 sm:my-4 w-full h-px bg-grey flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:opacity-100">
                <div className="w-full md:flex justify-between space-y-2 md:space-y-0 pr-6 md:pr-0 relative">
                    <div className="w-full flex flex-col relative">
                        <h4 className="text-size-13 sm:text-size-16 lg:text-size-20 xl:text-size-24 mb-1 md:mb-0 md:mt-1 md:order-2 font-medium">
                            {product.title}
                        </h4>
                        <h3 className="md:flex flex-wrap text-size-12 sm:text-size-14 lg:text-size-16 text-grey font-light md:order-1">
                            <span className="block w-max md:mr-3">
                                {product.subtitle}
                            </span>
                        </h3>
                        {product.tag && (
                            <h4 className="text-size-12 sm:text-size-14 md:text-size-12 md:leading-none md:absolute top-0 right-0 md:px-2.5 md:py-1 md:border border-grey rounded-full text-grey">
                                {product.tag}
                            </h4>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function ProductGridSection() {
    const [activeTab, setActiveTab] = useState(0);
    const [prevEl, setPrevEl] = useState<HTMLElement | null>(null);
    const [nextEl, setNextEl] = useState<HTMLElement | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    useEffect(() => {
        if (swiperRef.current && swiperRef.current.navigation) {
            swiperRef.current.navigation.update();
        }
    }, [activeTab]);

    return (
        <section className="shopify-section section">
            <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
                <div className="w-full mx-auto max-w-screen-full">
                    
                    {/* Tab Header (Custom Pagination) */}
                    <div className="border-b border-grey lg:mb-8 relative flex w-full overflow-x-auto scrollbar-hide">
                        {TABS.map((tab, index) => (
                            <div 
                                key={tab.id}
                                onClick={() => setActiveTab(index)}
                                // REPLACED CLSX WITH TEMPLATE LITERALS HERE
                                className={`cursor-pointer pb-3.5 sm:pb-4 xl:pb-5 mr-6 sm:mr-8 lg:mr-10 transition-all duration-300 relative flex-shrink-0 ${activeTab === index ? "opacity-100" : "opacity-40 hover:opacity-70"}`}
                            >
                                <h2 
                                    // REPLACED CLSX WITH TEMPLATE LITERALS HERE
                                    className={`text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none ${activeTab === index ? "font-normal" : "font-light"}`}
                                >
                                    {tab.title}
                                </h2>
                                {/* Active Underline */}
                                <div 
                                    // REPLACED CLSX WITH TEMPLATE LITERALS HERE
                                    className={`absolute bottom-0 left-0 w-full h-[3px] bg-black transition-transform duration-300 origin-left ${activeTab === index ? "scale-x-100" : "scale-x-0"}`}
                                ></div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile Navigation Buttons */}
                    <div className="flex justify-end space-x-2.5 sm:space-x-4 lg:hidden my-4 sm:my-6 md:my-8">
                        <div ref={setPrevEl} className="cursor-pointer opacity-60 hover:opacity-100">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="49" height="49" viewBox="0 0 49 49" className="block w-8 h-8 sm:w-12 sm:h-12">
                                <g><ellipse cx="24.5" cy="24.5" rx="24" ry="24" stroke="#000" /></g>
                                <path d="M21.22 24.5L27.3 18.38L26.6 17.68L19.82 24.5L26.6 31.32L27.3 30.62L21.22 24.5Z" fill="#000" />
                            </svg>
                        </div>
                        <div ref={setNextEl} className="cursor-pointer opacity-60 hover:opacity-100">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="49" height="49" viewBox="0 0 49 49" className="block w-8 h-8 sm:w-12 sm:h-12">
                                <g><ellipse cx="24.5" cy="24.5" rx="24" ry="24" stroke="#000" /></g>
                                <path d="M29.17 24.5L22.4 17.68L21.7 18.38L27.77 24.5L21.7 30.62L22.4 31.32L29.17 24.5Z" fill="#000" />
                            </svg>
                        </div>
                    </div>

                    <div className="w-full">
                        <div className="fade-in-animation" key={activeTab}>
                             <Swiper
                                modules={[Navigation]}
                                onBeforeInit={(swiper) => {
                                    swiperRef.current = swiper;
                                }}
                                navigation={{
                                    prevEl,
                                    nextEl,
                                }}
                                slidesPerView={2.1}
                                spaceBetween={12}
                                breakpoints={{
                                    768: { slidesPerView: 2.4, spaceBetween: 20 },
                                    1024: { slidesPerView: 3.2, spaceBetween: 20 },
                                    1440: { slidesPerView: 4, spaceBetween: 24 },
                                    1920: { slidesPerView: 4, spaceBetween: 32 },
                                }}
                                className="w-full"
                            >
                                {TABS[activeTab].products.map((product, i) => (
                                    <SwiperSlide key={`${activeTab}-${i}`} className="md:pb-2 md:border-b border-grey">
                                        <ProductCard product={product} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .fade-in-animation {
                    animation: fadeIn 0.5s ease-out forwards;
                }
            `}</style>
        </section>
    );
}