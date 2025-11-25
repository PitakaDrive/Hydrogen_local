import { useRef, useState, useEffect } from 'react';
//index-2025-section4-video.mp4
//index-2025-section4-video-cover.webp
const VIDEO_PATH = "index-2025-section4-video.mp4";
const COVER_IMAGE_PATH = "index-2025-section4-video-cover.webp";
export function WeavingVideoSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    const togglePlay = (play: boolean) => {
        if (!videoRef.current) return;
        if (play) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasInteracted && videoRef.current) {
                        togglePlay(true);
                    } else if (!entry.isIntersecting && videoRef.current) {
                        togglePlay(false);
                    }
                });
            },
            { threshold: 0.5 }
        );
        if (videoRef.current) observer.observe(videoRef.current);
        return () => observer.disconnect();
    }, [hasInteracted]);

    const handleManualPlay = () => {
        setHasInteracted(true);
        togglePlay(true);
    };

    const handleManualPause = () => {
        setHasInteracted(true);
        togglePlay(false);
    };

    return (
        <section className="shopify-section section">
            <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:py-20 sm:py-24 md:py-28 lg:py-32 xl:py-36">
                <div className="w-full mx-auto max-w-screen-full">
                    <h2 className="text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none pb-3.5 sm:pb-4 xl:pb-5 border-b border-grey">
                        编织，从不是单纯的工艺
                    </h2>
                    <p className="sm:w-max text-size-12 sm:text-size-14 xl:text-size-16 font-light text-grey my-4 sm:my-6 lg:my-8">
                        它是我们将先进纤维、功能与理念交织的方式——<br className="hidden sm:block" />以创造更轻盈、更精致、更可持续的产品。
                    </p>
                    <div className="block w-full aspect-[16/9] relative overflow-hidden">
                        <div className="w-full h-full relative">
                            {/* Cover */}
                            <div className={`absolute inset-0 transition-opacity duration-300 z-10 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                                <div className="absolute inset-0 p-6 flex justify-center items-center">
                                    <div className="w-12 sm:w-20 cursor-pointer"  onClick={handleManualPlay}>
                                        {/* Custom Play Button style for this section (White/Translucent) */}
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" className="block w-full h-full rounded-full bg-white/40">
                                            <path d="M40,0C17.91,0,0,17.91,0,40C0,62.09,17.91,80,40,80C62.09,80,80,62.09,80,40C80,17.91,62.09,0,40,0ZM32.13,57.34L32.13,22.66L58.38,40L32.13,57.34Z" fill="#fff" />
                                        </svg>
                                    </div>
                                </div>
                                <img
                                    src={COVER_IMAGE_PATH}
                                    width="2560"
                                    height="1440"
                                    alt="Video Cover"
                                    className="block w-full h-full object-cover"
                                />
                            </div>
                            
                            {/* Video */}
                            <div className={`absolute inset-0 transition-opacity duration-300 ${isPlaying ? 'opacity-100 z-20' : 'opacity-0 z-0'}`}>
                                <div className="absolute bottom-0 right-0 p-6 z-30">
                                    <div className="w-8 h-8 cursor-pointer" onClick={handleManualPause}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 43 43" className="block w-full h-full"><g><ellipse fill="none" stroke="#fff" cx="21.5" cy="22" rx="21" ry="21" /></g><line fill="none" stroke="#fff" x1="16.65" y1="16.5" x2="29.35" y2="16.5" transform="matrix(0,1,-1,0,33,-1)" /><line fill="none" stroke="#fff" x1="26.65" y1="16.5" x2="39.35" y2="16.5" transform="matrix(0,1,-1,0,43,-11)" /></svg>
                                    </div>
                                </div>
                                <video
                                    ref={videoRef}
                                    muted
                                    loop
                                    playsInline
                                    className="block w-full h-full object-cover"
                                >
                                    {/* Explicit source tag using the constant */}
                                    <source src={VIDEO_PATH} type="video/mp4" />
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}