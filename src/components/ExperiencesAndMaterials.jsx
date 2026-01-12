import { useEffect, useRef, useState } from 'react';

const ExperiencesAndMaterials = () => {
    const experienceRef = useRef(null);
    const materialsRef = useRef(null);
    const [isVisible, setIsVisible] = useState({ experience: false, materials: false });

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (entry.target === experienceRef.current) {
                        setIsVisible((prev) => ({ ...prev, experience: true }));
                    } else if (entry.target === materialsRef.current) {
                        setIsVisible((prev) => ({ ...prev, materials: true }));
                    }
                }
            });
        }, observerOptions);

        if (experienceRef.current) observer.observe(experienceRef.current);
        if (materialsRef.current) observer.observe(materialsRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <div className="bg-white py-24 sm:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">

                {/* Part 1 – Experiences */}
                <div
                    ref={experienceRef}
                    className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 transition-all duration-1000 ease-out ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                        }`}
                >
                    {/* Left: Image Card */}
                    <div className="lg:w-1/2 relative group">
                        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1000&auto=format&fit=crop"
                                alt="Beautifully furnished living room showing furniture experience"
                                className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-100 rounded-full -z-10 blur-2xl opacity-60 group-hover:scale-125 transition-transform duration-700"></div>
                    </div>

                    {/* Right: Content */}
                    <div className="lg:w-1/2 space-y-6">
                        <span className="text-orange-500 font-bold tracking-widest text-sm uppercase">Experiences</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            We Provide You The Best Experience
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                            You don't have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and luxury style and with premium quality materials.
                        </p>
                        <a
                            href="#"
                            className="inline-flex items-center text-orange-500 font-bold text-lg hover:text-orange-600 transition-colors group"
                        >
                            More Info
                            <svg className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Part 2 – Materials */}
                <div
                    ref={materialsRef}
                    className={`flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20 transition-all duration-1000 ease-out delay-200 ${isVisible.materials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                        }`}
                >
                    {/* Left: Content */}
                    <div className="lg:w-1/2 space-y-6">
                        <span className="text-orange-500 font-bold tracking-widest text-sm uppercase">Materials</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            Very Serious Materials For Making Furniture
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                            Make your room feel more comfortable and luxurious with our furniture made from high-quality materials carefully selected for each piece.
                        </p>
                        <a
                            href="#"
                            className="inline-flex items-center text-orange-500 font-bold text-lg hover:text-orange-600 transition-colors group"
                        >
                            More Info
                            <svg className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>

                    {/* Right: Asymmetrical Image Collage */}
                    <div className="lg:w-1/2 relative h-[450px] md:h-[550px] w-full max-w-[600px]">
                        {/* Main Collage Image */}
                        <div className="absolute top-0 right-0 w-3/4 h-3/4 overflow-hidden rounded-3xl shadow-xl group cursor-pointer">
                            <img
                                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop"
                                alt="Premium furniture materials"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Secondary Overlapping Image 1 */}
                        <div className="absolute bottom-10 left-0 w-2/5 h-2/5 overflow-hidden rounded-2xl shadow-xl border-8 border-white group cursor-pointer">
                            <img
                                src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1000&auto=format&fit=crop"
                                alt="Premium wood grain"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Secondary Overlapping Image 2 */}
                        <div className="absolute top-1/4 -left-4 w-1/4 h-1/4 overflow-hidden rounded-2xl shadow-lg border-4 border-white group cursor-pointer">
                            <img
                                src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1000&auto=format&fit=crop"
                                alt="Fabric materials"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Accent Circle */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ExperiencesAndMaterials;
