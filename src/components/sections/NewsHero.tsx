export default function NewsHero() {
    const categories = [
        { name: "Tin tức", active: true },
        { name: "Sự kiện", active: false },
        { name: "Xu hướng giáo dục quốc tế", active: false },
        { name: "Kì thi quốc tế", active: false },
    ];

    return (
        <section className="pt-52 pb-40 bg-white">
            <div className="container mx-auto px-4 flex flex-col items-center text-center">
                {/* Badge */}
                <span className="bg-blue-600 text-white px-6 py-1.5 rounded-full text-sm font-medium mb-12">
                    Blog
                </span>

                {/* Title */}
                <h1 className="text-6xl md:text-7xl font-bold text-black mb-10 tracking-tight">
                    TIN TỨC VỀ KIẾN TRẺ
                </h1>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4">
                    {categories.map((category) => (
                        <button
                            key={category.name}
                            className={`px-6 py-2 rounded-full border text-base font-medium transition-all ${category.active
                                ? "bg-[#B0E519] border-[#C3F53C] text-black"
                                : "bg-white border-[#000000] text-gray-700 hover:border-gray-400"
                                }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
