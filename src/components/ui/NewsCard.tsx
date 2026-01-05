import Link from "next/link";
import Image from "next/image";
import { NewsItem } from "@/data/news";

interface NewsCardProps {
    item: NewsItem;
}

export default function NewsCard({ item }: NewsCardProps) {
    return (
        <Link
            href={`/news/${item.id}`}
            className={`group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full ${item.isDark ? 'bg-black text-white' : 'bg-[#F4F4F4] text-gray-900 border border-gray-100'
                }`}
        >
            <div className="relative h-64 w-full overflow-hidden p-2">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>

                {item.category === "New" && (
                    <div className="absolute top-6 left-6 bg-[#C3F53C] text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider z-10">
                        {item.category}
                    </div>
                )}
            </div>

            <div className="p-6 flex flex-col grow pt-2">
                <h3 className={`text-2xl font-bold mb-3 line-clamp-2 leading-snug ${item.isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                    {item.title}
                </h3>

                <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-lg font-medium text-[#A0A0A0]">
                        {item.date}
                    </span>
                </div>
            </div>
        </Link>
    );
}
