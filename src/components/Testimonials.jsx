import { useState, useEffect, useRef } from 'react';

const testimonials = [
    {
        id: 1,
        name: 'Bang Ngoc',
        title: 'Interior Designer',
        quote: '“Terimakasih banyak, arvento! Berkat arvento sekarang rumahku sangat nyaman dan jadi lebih modern.”',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
        bgImage: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Iky San',
        title: 'Architect',
        quote: '“Arvento helps me to find the best furniture for my architectural projects with very competitive prices.”',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
        bgImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Sidiq Hafidz',
        title: 'Home Owner',
        quote: '“Sangat puas dengan pelayanan arvento. Barangnya bagus-bagus dan pengirimannya sangat cepat.”',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
        bgImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Sarah Kim',
        title: 'Real Estate Developer',
        quote: '“The quality of materials arvento uses is top notch. It really adds value to the properties I develop.”',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
        bgImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'David Wilson',
        title: 'Furniture Enthusiast',
        quote: '“I love the minimal but luxury feel of their products. It fits perfectly with my home aesthetic.”',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop',
        bgImage: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=600&auto=format&fit=crop'
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    // Intersection Observer for entrance animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % (testimonials.length - 2));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + (testimonials.length - 2)) % (testimonials.length - 2));
    };

    return (
        <section
            ref={sectionRef}
            className={`bg-white py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-orange-500 font-bold tracking-widest text-sm uppercase">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4">
                        Our Client Reviews
                    </h2>
                </div>

                {/* Carousel Container */}
                <div className="relative group">
                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:flex"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 hidden md:flex"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Cards Slider */}
                    <div className="overflow-hidden px-4 md:px-0">
                        <div
                            className="flex transition-transform duration-700 ease-out"
                            style={{ transform: `translateX(-${currentIndex * (100 / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1))}%)` }}
                        >
                            {testimonials.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex-none w-full md:w-1/2 lg:w-1/3 p-4"
                                >
                                    <div className="relative h-[480px] rounded-3xl overflow-hidden group/card shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
                                        {/* Background Image */}
                                        <div className="absolute inset-0">
                                            <img
                                                src={item.bgImage}
                                                alt="Room Review Background"
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/10"></div>
                                        </div>

                                        {/* Floating Content Box */}
                                        <div className="absolute bottom-6 left-6 right-6 bg-white p-6 pt-10 rounded-2xl shadow-lg text-center">
                                            {/* Avatar */}
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 border-4 border-white rounded-full overflow-hidden w-20 h-20 shadow-md">
                                                <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                                            </div>

                                            <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                                            <p className="text-gray-500 text-sm mb-4">{item.title}</p>

                                            <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                                                {item.quote}
                                            </p>

                                            {/* Rating */}
                                            <div className="flex justify-center space-x-1">
                                                {[...Array(item.rating)].map((_, i) => (
                                                    <svg key={i} className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Navigation Dots */}
                    <div className="flex justify-center mt-8 space-x-2 md:hidden">
                        {Array.from({ length: testimonials.length }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-6 bg-orange-500' : 'bg-gray-300'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
