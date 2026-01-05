import { NEWS_ITEMS, NewsItem } from "@/data/news";
import NewsCard from "@/components/ui/NewsCard";

const DEFAULT_POPULAR_ITEMS: NewsItem[] = [
    {
        id: 1,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=800&auto=format&fit=crop",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        isDark: false,
    },
    {
        id: 2,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        isDark: false,
    },
    {
        id: 3,
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        isDark: false,
    }
];

interface PopularNewsProps {
    excludeId?: number;
    items?: NewsItem[];
    maxWidth?: string;
    showPadding?: boolean;
}

export default function PopularNews({
    excludeId,
    items,
    maxWidth = "container mx-auto",
    showPadding = true
}: PopularNewsProps = {}) {
    // Use provided items or fall back to NEWS_ITEMS or default
    let displayItems = items || NEWS_ITEMS.length > 0 ? NEWS_ITEMS : DEFAULT_POPULAR_ITEMS;

    // Filter out excluded item if specified
    if (excludeId) {
        displayItems = displayItems.filter(item => item.id !== excludeId);
    }

    // Take first 3 items
    displayItems = displayItems.slice(0, 3);

    return (
        <section className={showPadding ? "py-16 md:py-24 bg-white" : "bg-white"}>
            <div className={`${maxWidth} px-4`}>
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <h2 className="text-3xl md:text-5xl font-bold text-black uppercase tracking-tight">
                        Bài viết phổ biến
                    </h2>

                    {/* Controls */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="flex gap-3">
                            <button className="w-12 h-12 rounded-full bg-[#E5E7EB] text-white flex items-center justify-center hover:bg-gray-300 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            </button>
                            <button className="w-12 h-12 rounded-full bg-[#E5E7EB] text-white flex items-center justify-center hover:bg-gray-300 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </button>
                        </div>
                        {/* Dots Indicators */}
                        <div className="flex items-center gap-2">
                            <span className="w-8 h-2.5 rounded-full bg-blue-600"></span>
                            <span className="w-2.5 h-2.5 rounded-full border border-gray-300 bg-white"></span>
                            <span className="w-2.5 h-2.5 rounded-full border border-gray-300 bg-white"></span>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayItems.map((item) => (
                        <NewsCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
