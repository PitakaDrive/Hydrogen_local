import type { Page as PageType } from '@shopify/hydrogen/storefront-api-types';
import React, { useState, useEffect, useRef } from 'react';
// In Hydrogen, you usually import Image from @shopify/hydrogen
import { Image } from '@shopify/hydrogen'; 
// Import Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Controller, EffectFade, Grid } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/grid';

/* --- 1. DATA CONSTANTS (Replacing Liquid assignments) --- */

// Replacing: {%- assign core_values = 'Light,Precise...' -%}
const CORE_VALUES = [
  { name: 'Light', height: 'h-64', desc: 'Light is not just about weight...', fullDesc: 'Light is not just about weight. It is how we design, how we think, and how we live — with clarity, with ease, with freedom.' },
  { name: 'Precise', height: 'h-64', desc: 'Every line, every join, every material...', fullDesc: 'Every line, every join, every material — precisely considered. Precision is not rigidity; it\'s a language of discipline and elegance.' },
  { name: 'Intentional', height: 'h-96', desc: 'Nothing is accidental...', fullDesc: 'Nothing is accidental. Every product begins with intention — to remove the noise, reduce the burden, and amplify the meaning.' },
  { name: 'Present', height: 'h-52', desc: 'We design for now...', fullDesc: 'We design for now — to anchor you at this moment. In a distracted world, we build tools that help you return to presence.' },
  { name: 'Woven', height: 'h-64', desc: 'We weave not just fibers, but philosophy...', fullDesc: 'We weave not just fibers, but philosophy. The structure is the story. What we make carries the logic — of science, of nature, of time.' },
];

// Replacing: {%- assign slide1_s5_text_year... -%}
const HISTORY_DATA = [
  { year: '2015', title: 'Brand Founded', desc: 'PITAKA was established by James Cheng, starting aramid fiber phone case journey.' },
  { year: '2016', title: 'First Magnetic Aramid Phone Case', desc: 'The team has started developing the world’s first magnetic aramid fiber phone case.' },
  { year: '2017', title: 'Magnetic Ecosystem Established', desc: 'James was fully dedicated to phone accessories magnetic ecosystems. The MagEZ product line forms the solid foundation of PITAKA’s product portfolio.' },
  { year: '2021', title: 'Fusion Weaving Technology Debuts', desc: 'The year of innovation. PITAKA created Fusion Weaving technology, eventually pushed the limits of colors.' },
  { year: '2022', title: 'Bagasse Packaging Upgrade', desc: 'A big step in sustainability, PITAKA committed to deploysticization and switched to the biodegradable bagasse package.' },
  { year: '2023', title: 'Moment Series Launched', desc: 'The original Fusion Weaving and 3D Weaving designers can truly create with freedom.' },
  { year: '2024', title: 'Cross-Industry Collaborations Begin', desc: 'The Collaboration collection offers a technique to push boundaries and defy limitations.' },
  { year: '2025', title: 'To Be Continued', desc: '' },
];

const PITALAB_ITEMS = [
  { name: 'PitaTap™', desc: 'Guards camera control button without sacrificing touch sensitivity.', video: 'pitaTap_video' },
  { name: 'Lumintex', desc: 'An ultra-thin polymer fiber accomplished making yarns to glow in the dark.', video: 'lumintex_video' },
  { name: 'Cadmyra™', desc: 'Tough and resilience, the material boasts a fabric-like supple texture and can be sewed.', video: 'cadmyra_video' },
  { name: 'SlimBoard™', desc: 'Glue-free tech makes cases lighter, thinner, and eco-friendly.', video: 'slimboard_video' },
];

// Placeholder for the Liquid {% render 'video-set' %}
// You need to replace this with your actual Video component implementation
const VideoSet = ({ name, className }: { name: string, className?: string }) => (
  <div className={`bg-gray-200 w-full h-full flex items-center justify-center ${className}`}>
    <span>Video: {name}</span>
  </div>
);

/* --- 2. THE COMPONENT --- */
export function AboutUs2025Layout({ page }: { page: PageType }) {
//export default function AboutUs2025Layout() {
  const [activeCoreValue, setActiveCoreValue] = useState<string | null>(null);
  
  // Styles Constants
  const wClass = 'w-full max-w-screen-full mx-auto';
  const pdClass_x = 'px-6 sm:px-10 lg:px-12 xl:px-16';
  const titleClass_h2 = 'text-size-24 xs:text-size-28 sm:text-size-32 lg:text-size-40 xl:text-size-48 leading-none';
  const titleClass_h3 = 'text-size-14 xs:text-size-16 sm:text-size-20 md:text-size-24 lg:text-size-28 xl:text-size-32 leading-none';
  const descClass = 'text-size-12 sm:text-size-16 md:text-size-18 lg:text-size-20 xl:text-size-24 font-light';

  // State to sync Swipers if needed (mimicking controller)
  const [heroSwiper, setHeroSwiper] = useState(null);
  const [contentSwiper, setContentSwiper] = useState(null);

  return (
    <div className="about_us-container pt-2.5 sm:pt-4">
      {/* --- HERO SECTION --- */}
      <div className={`section-hero pb-4 ${pdClass_x}`}>
        <div className={wClass}>
          <div className="aspect-w-3 aspect-h-4 sm:aspect-w-5 md:aspect-h-2 lg:aspect-w-8 lg:aspect-h-3">
            <div className="w-full h-full text-size-48 sm:text-size-56 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none text-white text-center">
              <Swiper
                modules={[EffectFade, Controller]}
                effect="fade"
                speed={1000}
                spaceBetween={12}
                allowTouchMove={false}
                onSwiper={setHeroSwiper}
                className="w-full h-full"
              >
                <SwiperSlide className="relative">
                   <div className="absolute inset-0 flex justify-center items-center">
                      <div className="space-y-2">
                        <h2>Carry Lighter, <br className="block sm:hidden" />Live Now.</h2>
                        <p className="text-size-12 sm:text-size-16 font-light leading-normal">
                          When technology becomes structure, <br className="hidden sm:block" />
                          and design returns to intention — life feels lighter.
                        </p>
                      </div>
                    </div>
                    {/* Note: Use standard img or Hydrogen Image component here */}
                    <img src="about/about-2025-slide1-section-hero-s.webp" className="block w-full h-full object-cover bg-black" alt="Hero 1" />
                </SwiperSlide>
                <SwiperSlide className="relative">
                    <div className="absolute inset-0 flex justify-center items-center">
                      <h2>Lightness Is <br className="block sm:hidden" />Our Genesis</h2>
                    </div>
                    <img src="about/about-2025-slide2-section-hero-s.webp" className="block w-full h-full object-cover bg-black" alt="Hero 2" />
                </SwiperSlide>
                <SwiperSlide className="relative">
                   <div className="absolute inset-0 flex justify-center items-center">
                      <h2>Innovative</h2>
                    </div>
                    <img src="about/about-2025-slide3-section-hero-s.webp" className="block w-full h-full object-cover bg-black" alt="Hero 3" />
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT SWIPER --- */}
      <div className="sticky-container">
        {/* Replaced 'hcSticky' with CSS sticky */}
        <div className={`sticky-pagination ${pdClass_x} bg-grey-100 z-20 sticky top-0`}>
          <div className={`${wClass} py-2 sm:py-5 lg:py-6 xl:py-8`}>
            <div className="w-full sm:w-2/3 md:w-5/9 lg:w-2/5 xl:w-1/3 mx-auto">
               {/* Custom Pagination Logic would go here, usually controlled by state */}
               <div className="flex justify-between">
                  <span>About Us</span>
                  <span>Lightness</span>
                  <span>Innovation</span>
               </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-4">
          <Swiper
             modules={[Controller]}
             onSwiper={setContentSwiper}
             controller={{ control: heroSwiper }}
             autoHeight={true}
             spaceBetween={12}
             speed={1000}
          >
            {/* --- SLIDE 1: ABOUT US --- */}
            <SwiperSlide>
              <div className="slide-inner">
                 {/* ... (Previous Mission & Vision Content Omitted for brevity, logic is same as standard HTML) ... */}
                 
                 {/* --- CORE VALUES ANIMATION SECTION (Logic Conversion) --- */}
                 <div className={`${pdClass_x} py-6 sm:py-10 lg:py-12 xl:py-16`}>
                    <div className={wClass}>
                       <div className="grid grid-cols-4 md:grid-cols-3 items-start gap-x-3 sm:gap-x-5 lg:gap-x-6 xl:gap-x-8 gap-y-7 sm:gap-y-10">
                          
                          {/* Animation Area */}
                          <div className="col-span-4 md:col-span-2 aspect-w-5 aspect-h-3 bg-grey-200 bg-opacity-40">
                             <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
                                <img src="about/about-2025-slide1-section4.svg" alt="Core Values" className="block w-full" />
                                <div className="absolute inset-0">
                                   {/* LOOP: Display Core Values on Image */}
                                   {CORE_VALUES.map((val) => (
                                      <div 
                                        key={val.name}
                                        className={`absolute core-value flex flex-col items-center space-y-4 ${activeCoreValue === val.name ? 'active' : ''}`}
                                        name={val.name.toLowerCase()} // Used for CSS positioning
                                        onMouseEnter={() => setActiveCoreValue(val.name)}
                                        onMouseLeave={() => setActiveCoreValue(null)}
                                      >
                                         <h4 className="text-size-32"><span className="block">{val.name}</span></h4>
                                         <span className={`core-line block w-0.5 ${val.height} bg-black`}></span>
                                      </div>
                                   ))}
                                </div>
                             </div>
                          </div>

                          {/* List Area */}
                          <div className="col-span-3 md:col-span-1 space-y-5 sm:space-y-8">
                            <h2 className={titleClass_h2}>Our Core Values</h2>
                            <ul className={`core-content-list md:w-11/12 lg:w-9/10 xl:w-4/5 space-y-6 ${descClass}`}>
                              {/* LOOP: Display List Items */}
                              {CORE_VALUES.map((val) => (
                                <li 
                                  key={val.name} 
                                  className={activeCoreValue === val.name ? 'active' : ''}
                                  onMouseEnter={() => setActiveCoreValue(val.name)}
                                  onMouseLeave={() => setActiveCoreValue(null)}
                                >
                                  <span className="block font-medium md:font-normal mb-1.5">{val.name}:</span>
                                  {/* Logic for showing full vs ellipsis */}
                                  <span className={`hidden md:block text-grey ${activeCoreValue === val.name ? 'hidden' : 'block'}`}>
                                    {val.desc}
                                  </span>
                                  <span className={`block ${activeCoreValue === val.name ? 'block' : 'md:hidden shrink-text'}`}>
                                    {val.fullDesc}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                       </div>
                    </div>
                 </div>

                 {/* --- HISTORY SECTION (Loop Conversion) --- */}
                 <div className={`${pdClass_x} py-8 sm:py-12 md:py-14 lg:py-16 xl:py-20`}>
                    <div className={wClass}>
                       <h2 className={titleClass_h2}>Our History of Innovation</h2>
                       {/* Nested Swiper for History */}
                       <Swiper
                         modules={[Navigation]}
                         navigation
                         slidesPerView={2.6}
                         spaceBetween={12}
                         breakpoints={{
                           768: { slidesPerView: 3.2 },
                           1024: { slidesPerView: 3.6 }
                         }}
                         className="mt-8"
                       >
                         {HISTORY_DATA.map((item, index) => (
                           <SwiperSlide key={index} className="flex flex-col h-auto">
                              <img src={`about/about-2025-slide1-section5-${index + 1}.webp`} width="392" height="490" className="block w-full h-auto flex-shrink-0" />
                              <div className="w-full h-full flex flex-col justify-between mt-2.5 sm:mt-4 py-2 border-t border-b">
                                <h3 className={`${descClass} md:font-normal py-1`}>{item.title}</h3>
                                <p className="text-size-12 sm:text-size-14 lg:text-size-16 text-grey font-light hidden md:block">
                                  {item.desc}
                                </p>
                                <span className={`block ${titleClass_h3} font-normal pt-4`}>{item.year}</span>
                              </div>
                           </SwiperSlide>
                         ))}
                       </Swiper>
                    </div>
                 </div>
              </div>
            </SwiperSlide>
            
            {/* --- SLIDE 2: LIGHTNESS --- */}
            <SwiperSlide>
               <div className="slide-inner">
                  {/* Example of VideoSet usage */}
                  <div className={`${pdClass_x} py-8`}>
                     <div className={wClass}>
                        <VideoSet name="about-2025-slide2-video-s31" />
                     </div>
                  </div>
               </div>
            </SwiperSlide>

             {/* --- SLIDE 3: INNOVATION --- */}
            <SwiperSlide>
               <div className="slide-inner">
                  {/* PITALAB Loop Example */}
                  <div className={wClass}>
                     <Swiper modules={[Grid]} grid={{ rows: 4, fill: 'column' }}>
                       {PITALAB_ITEMS.map((item, i) => (
                          <SwiperSlide key={i}>
                             <h3>{item.name}</h3>
                             <p>{item.desc}</p>
                             <VideoSet name={item.video} />
                          </SwiperSlide>
                       ))}
                     </Swiper>
                  </div>
               </div>
            </SwiperSlide>

          </Swiper>
        </div>
      </div>

      {/* Keep your <style> tag here if you want to keep CSS in file, 
         or move it to a CSS module. 
         Note: In React, you cannot use {% loop %} inside <style>, 
         so hardcode the specific CSS values or use a CSS-in-JS solution.
      */}
      <style>{`
        .active .font-medium { text-decoration: underline; }
        /* Add the rest of your CSS here */
      `}</style>
    </div>
  );
}