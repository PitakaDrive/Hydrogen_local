import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router';

// Define paths as constants for easier management and visibility
const VIDEO_PATH = "index-custom-section56-video.mp4";
const COVER_IMAGE_PATH = "index-custom-section56-video-cover.webp";

export function PinButtonVideoSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    // Play/Pause handler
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

    // Intersection Observer for Autoplay
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    // Only auto-play if the user hasn't manually interacted (paused/played) yet
                    if (entry.isIntersecting && !hasInteracted && videoRef.current) {
                        togglePlay(true);
                    } else if (!entry.isIntersecting && videoRef.current) {
                        togglePlay(false);
                    }
                });
            },
            { threshold: 0.5 } // Trigger when 50% of the video is visible
        );

        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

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
            <div className="px-6 sm:px-10 lg:px-12 xl:px-16 pt-16 xs:pt-20 sm:pt-24 md:pt-28 lg:pt-32 xl:pt-36">
                <div className="w-full mx-auto max-w-screen-full">
                    <h2 className="text-size-28 sm:text-size-40 md:text-size-64 lg:text-size-80 xl:text-size-96 leading-none pb-3.5 sm:pb-4 xl:pb-5 border-b border-grey">
                        PinButton
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-12 md:py-6 xl:py-8">
                        <div className="col-span-1 md:col-span-5 md:flex justify-center items-center">
                            <div className="w-full md:w-4/5 lg:w-7/9 xl:w-3/4 py-4 sm:py-7 lg:py-8 md:space-y-7 lg:space-y-8 xl:space-y-10 flex justify-between items-center md:block">
                                <div className="space-y-1.5 sm:space-y-3 lg:space-y-4">
                                    <h3 className="text-size-14 xs:text-size-16 sm:text-size-20 md:text-size-32 lg:text-size-40 xl:text-size-48 tracking-tight leading-none">
                                        唯一一款拥有快捷功能键的手机壳。 <br className="hidden md:block" />
                                    </h3>
                                    <p className="text-size-12 xs:text-size-14 sm:text-size-16 lg:text-size-20 xl:text-size-24 font-light text-grey">
                                        现已支持 Samsung S25 与 Pixel。
                                    </p>
                                </div>
                                <Link
                                    to="/products/pinbutton-phone-cases"
                                    className="block flex-shrink-0 w-max text-size-12 xs:text-size-14 sm:text-size-16 lg:text-size-20 xl:text-size-24 leading-none font-light py-1.5 sm:py-2 lg:py-2.5 px-4 sm:px-6 lg:px-8 border rounded-full"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    了解更多
                                </Link>
                            </div>
                        </div>
                        <div className="col-span-1 md:col-span-7">
                            <div className="block w-full aspect-w-16 aspect-h-9 min-h-[600px] relative overflow-hidden">
                                <div className="w-full h-full">
                                    {/* Video Cover & Play Button */}
                                    <div 
                                        className={`absolute inset-0 transition-opacity duration-300 z-10 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                                    >
                                        <div className="absolute inset-0 p-6 flex justify-center items-center">
                                            <div className="w-12 sm:w-20 cursor-pointer opacity-70 hover:opacity-100" onClick={handleManualPlay}>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" className="block w-full h-full">
                                                    <path d="M40,0C17.91,0,0,17.91,0,40C0,62.09,17.91,80,40,80C62.09,80,80,62.09,80,40C80,17.91,62.09,0,40,0ZM32.13,57.34L32.13,22.66L58.38,40L32.13,57.34Z" fill="#000" />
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

                                    {/* Video Element */}
                                    <div className={`absolute inset-0 transition-opacity duration-300 ${isPlaying ? 'opacity-100 z-20' : 'opacity-0 z-0'}`}>
                                        <div className="absolute bottom-0 right-0 p-6 z-30">
                                             <div className="w-8 h-8 cursor-pointer" onClick={handleManualPause}>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 43 43" className="block w-full h-full">
                                                     <g><ellipse fill="none" stroke="#000" cx="21.5" cy="22" rx="21" ry="21" /></g>
                                                     <line fill="none" stroke="#000" x1="16.65" y1="16.5" x2="29.35" y2="16.5" transform="matrix(0,1,-1,0,33,-1)" />
                                                     <line fill="none" stroke="#000" x1="26.65" y1="16.5" x2="39.35" y2="16.5" transform="matrix(0,1,-1,0,43,-11)" />
                                                </svg>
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
                </div>
            </div>
        </section>
    );
}