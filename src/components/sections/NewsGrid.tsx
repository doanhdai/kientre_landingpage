import { NEWS_ITEMS } from "@/data/news";
import NewsCard from "@/components/ui/NewsCard";

export default function NewsGrid() {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {NEWS_ITEMS.map((item) => (
                        <NewsCard key={item.id} item={item} />
                    ))}
                </div>

                {/* Pagination */}
                <div className="mt-16 flex flex-col items-center gap-6">
                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                        <button className="w-14 h-14 rounded-full bg-[#C4C4C4] hover:bg-gray-400 text-white flex items-center justify-center transition-colors">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 19l-7-7 7-7"></path></svg>
                        </button>
                        <button className="w-14 h-14 rounded-full bg-[#C4C4C4] hover:bg-gray-400 text-white flex items-center justify-center transition-colors">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5l7 7-7 7"></path></svg>
                        </button>
                    </div>

                    {/* Dots Indicators */}
                    <div className="flex items-center gap-3 mt-2">
                        <span className="h-3 w-12 rounded-full bg-blue-600"></span>
                        <span className="h-3 w-3 rounded-full border border-gray-300 bg-white"></span>
                        <span className="h-3 w-3 rounded-full border border-gray-300 bg-white"></span>
                    </div>
                </div>
            </div>
        </section>
    );
}
