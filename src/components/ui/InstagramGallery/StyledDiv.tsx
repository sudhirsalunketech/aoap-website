import React, { useMemo, useState } from 'react'; // ADDED useState

// --- 1. DATA TYPES AND DEFINITION ---
interface MediaItem {
    id: number;
    type: 'image' | 'video';
    url: string;
    caption: string;
}

// Media data remains the same
const mediaData: MediaItem[] = [
    { id: 1, type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', caption: 'Mud Run Action' },
    { id: 2, type: 'image', url: 'https://picsum.photos/id/357/800/600', caption: 'High Jump Course' },
    { id: 3, type: 'image', url: 'https://picsum.photos/id/403/800/600', caption: 'Event Check-In' },
    { id: 4, type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', caption: 'Night Truck Battle' },
    { id: 5, type: 'image', url: 'https://picsum.photos/id/405/800/600', caption: 'Rider Profile' },
    
    { id: 6, type: 'image', url: 'https://picsum.photos/id/1060/800/600', caption: 'River Trail' },
    { id: 7, type: 'image', url: 'https://picsum.photos/id/866/800/600', caption: 'Sunset Drive' },
    { id: 8, type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', caption: 'Race Day Fun' },
    { id: 9, type: 'image', url: 'https://picsum.photos/id/500/800/600', caption: 'Stadium Lights' },
    { id: 10, type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', caption: 'Joyrides' },
    
    { id: 11, type: 'image', url: 'https://picsum.photos/id/400/800/600', caption: 'Bridge Crossing' },
    { id: 12, type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4', caption: 'Classic Truck Show' },
    { id: 13, type: 'image', url: 'https://picsum.photos/id/403/800/600', caption: 'Water Splash' },
    { id: 14, type: 'image', url: 'https://picsum.photos/id/405/800/600', caption: 'Buildings View' },
    { id: 15, type: 'video', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', caption: 'End of Day' },
];

const ITEMS_PER_SLIDE = 5;
const SLIDE_GAP = '0.5rem'; 

// --- 2. MEDIA RENDERER (Single Item) ---
const MediaRenderer: React.FC<{ item: MediaItem }> = ({ item }) => (
    <div className="w-full h-full relative overflow-hidden bg-gray-900 border-2 border-white/5 rounded-xl transition duration-300 hover:scale-[1.01] hover:shadow-xl">
        {item.type === 'image' ? (
            <img 
                src={item.url} 
                alt={item.caption} 
                className="w-full h-full object-cover transition duration-300 hover:scale-105" 
            />
        ) : (
            <video 
                src={item.url} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover" 
            />
        )}
    </div>
);

// --- 3. DYNAMIC MEDIA GRID (Reusable Layout) ---
interface DynamicMediaGridProps {
    mediaItems: MediaItem[];
    // unitWidth prop will now be passed as '100vw'
    unitWidth: string; 
}

const DynamicMediaGrid: React.FC<DynamicMediaGridProps> = ({ mediaItems, unitWidth }) => {
    if (!mediaItems || mediaItems.length === 0) return null;

    const [main, ...rest] = mediaItems;
    const smallItems = rest.slice(0, 4);

    const mainGridStyle: React.CSSProperties = {
        gap: SLIDE_GAP,
        gridTemplateColumns: '1fr 1fr', 
        gridTemplateRows: '1fr', 
    };

    return (
        // Slide container: w-full h-full is now CRUCIAL for each slide to take up the visible area
        // Set flex-shrink-0 to prevent items from squishing
        <div className="flex-shrink-0 h-full" style={{ width: unitWidth }}> 
            <div
                className="w-full h-full grid rounded-2xl p-4"
                style={mainGridStyle} 
            >
                {/* Left Side (Large Image) - Item 1 */}
                <div className="h-full">
                    {main && <MediaRenderer item={main} />}
                </div>

                {/* Right Side (4 Small Squares) - Nested 2x2 grid */}
                <div 
                    className="grid grid-cols-2 grid-rows-2 h-full"
                    style={{ gap: SLIDE_GAP }} 
                >
                    {smallItems.map((item, i) => (
                        <div
                            key={i}
                            className="h-full" 
                        >
                            <MediaRenderer item={item} />
                        </div>
                    ))}
                    {/* Fills any potential empty slots with a placeholder */}
                    {Array(4 - smallItems.length).fill(0).map((_, i) => (
                        <div key={`placeholder-${i}`} className="bg-gray-800 rounded-xl flex items-center justify-center text-gray-500 text-sm">
                            Placeholder
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};


// --- 4. MAIN CAROUSEL (App Component) ---
const styleDiv: React.FC = () => {
    // REMOVED: const [currentSlideIndex, setCurrentSlideIndex] = useState(0); 

    const originalSlides = useMemo(() => {
        const result: MediaItem[][] = [];
        for (let i = 0; i < mediaData.length; i += ITEMS_PER_SLIDE) {
            const slide = mediaData.slice(i, i + ITEMS_PER_SLIDE);
            result.push(slide);
        }
        return result;
    }, []);

    // ADDED: Repeat the slides twice for a seamless infinite loop transition
    const infiniteSlides = useMemo(() => Array(2).fill(originalSlides).flat(), [originalSlides]);

    const totalSlideCount = originalSlides.length * 2;
    const originalContentWidth = originalSlides.length * 10; // e.g., 300%
    const scrollAmount = `${originalContentWidth}%`; // Distance to scroll
    
    // CORRECTED: The total track width is 2x the content (e.g., 600%)
    const totalContentWidth = `${totalSlideCount * 100}%`; 

    // Dynamic duration: 10 seconds per unique slide set (Adjust 10 to change speed)
    const animationDuration = `${originalSlides.length * 10}s`; 

    // ADDED: CSS Keyframes with Fade Out
    const scrollKeyframes = `
        @keyframes scroll-left {
            0% { 
                transform: translateX(0); 
                opacity: 1; 
            }
            90% { 
                transform: translateX(-${scrollAmount}); 
                opacity: 1; 
            }
            98% { 
                transform: translateX(-${scrollAmount}); 
                opacity: 0; 
            }
            100% { 
                transform: translateX(0); 
                opacity: 0; 
            }
        }
    `;

    return (
        <div className="h-full w-full text-white font-sans flex flex-col relative">
            
            {/* Main Scroller Container (Hidden Overflow) */}
            <div className="w-full h-full rounded-3xl overflow-hidden ">
                
                {/* ADDED: Inject CSS Keyframes and Animation Styles */}
                <style>{`
                    ${scrollKeyframes}
                    .infinite-scroller {
                        width: ${totalContentWidth};
                        display: flex;
                        animation: scroll-left ${animationDuration} linear infinite; 
                    }
                `}</style>
                
                {/* Scroller Track */}
                <div className="infinite-scroller-container w-full h-full">
                    <div className="infinite-scroller h-full"> 
                        {/* Map over the DOUBLED slide array */}
                        {originalSlides.map((slide, i) => (
                            <DynamicMediaGrid 
                                key={i} 
                                mediaItems={slide} 
                                // Each slide must take up 1 / totalSlideCount of the track
                                unitWidth={`${100 / totalSlideCount}%`} 
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* REMOVED: Navigation Buttons and Indicator Dots */}
            {/* The scroll will now run automatically via CSS animation */}
        </div>
    );
};

export default styleDiv;
