import { useState } from 'react';
import ProductCard from './ProductCard';
import ProductCarousel from './ProductCarousel';

const BestSellingProducts = () => {
    const [activeTab, setActiveTab] = useState('Chair');

    const tabs = ['Chair', 'Beds', 'Sofa', 'Lamp'];

    const allProducts = [
        // Chairs
        {
            id: 1,
            category: 'Chair',
            name: 'Sakarias Armchair',
            price: 392,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 2,
            category: 'Chair',
            name: 'Baltsar Chair',
            price: 299,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 3,
            category: 'Chair',
            name: 'Anjay Chair',
            price: 519,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 4,
            category: 'Chair',
            name: 'Nyantuy Chair',
            price: 921,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 5,
            category: 'Chair',
            name: 'Comfort Chair',
            price: 450,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1598198414976-ddb788ec80c1?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 18,
            category: 'Chair',
            name: 'Minimalist Chair',
            price: 189,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 20,
            category: 'Chair',
            name: 'Vintage Chair',
            price: 275,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 7,
            category: 'Beds',
            name: 'Modern King Bed',
            price: 1549,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 21,
            category: 'Beds',
            name: 'Industrial Loft Bed',
            price: 1100,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop',
        },
        // Sofa
        {
            id: 10,
            category: 'Sofa',
            name: 'Leather Sectional Sofa',
            price: 2499,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 11,
            category: 'Sofa',
            name: 'Modern Gray Sofa',
            price: 1199,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 12,
            category: 'Sofa',
            name: 'Velvet Blue Sofa',
            price: 1399,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 22,
            category: 'Sofa',
            name: 'Cloud Sofa',
            price: 3200,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=1000&auto=format&fit=crop',
        },
        // Lamp
        {
            id: 15,
            category: 'Lamp',
            name: 'Golden Floor Lamp',
            price: 189,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=1000&auto=format&fit=crop',
        },
        {
            id: 16,
            category: 'Lamp',
            name: 'Industrial Lamp',
            price: 129,
            rating: 5,
            image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=1000&auto=format&fit=crop',
        },
    ];

    const filteredProducts = allProducts.filter((product) => product.category === activeTab);

    return (
        <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-10 animate-fade-in-up">
                    Best Selling Product
                </h2>

                {/* Tabs */}
                <div className="flex justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
                    <div className="bg-gray-100 p-1.5 rounded-full flex flex-wrap justify-center gap-1 sm:gap-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 sm:px-10 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${activeTab === tab
                                    ? 'bg-white shadow-md text-gray-900'
                                    : 'text-gray-500 hover:text-gray-800'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Carousel Section */}
                <div className="relative animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
                    <ProductCarousel>
                        {filteredProducts.map((product) => (
                            <div
                                key={product.id}
                                className="flex-none w-[260px] sm:w-[280px] md:w-[300px] lg:w-[calc(25%-18px)] p-2 mb-4"
                            >
                                <div className="h-full">
                                    <ProductCard product={product} />
                                </div>
                            </div>
                        ))}
                    </ProductCarousel>
                </div>

                {/* View All */}
                <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
                    <a
                        href="#"
                        className="group inline-flex items-center text-orange-500 font-bold text-lg hover:text-orange-600 transition-colors"
                    >
                        View All
                        <svg
                            className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default BestSellingProducts;
