import { NEWS_ITEMS } from "@/data/news";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PopularNews from "@/components/sections/PopularNews";

export async function generateStaticParams() {
    return NEWS_ITEMS.map((item) => ({
        id: item.id.toString(),
    }));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const newsItem = NEWS_ITEMS.find((item) => item.id === parseInt(id));

    if (!newsItem) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white">
            <div className="container mx-16 px-4 pt-32 pb-12">
                <div className="flex flex-col items-center relative mb-12">
                    <Link
                        href="/news"
                        className="absolute left-0 top-0 w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                        title="Quay lại"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </Link>

                    {/* Badge */}
                    <span className="bg-blue-600 text-white px-6 py-1.5 rounded-full text-sm font-medium mb-8">
                        Blog
                    </span>

                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-6 leading-tight max-w-4xl">
                        {newsItem.title}
                    </h1>

                    {/* Meta */}
                    <div className="flex flex-col items-center gap-1 text-sm text-gray-500">
                        <span className="font-semibold text-black text-[22px]">by Kiến Trẻ</span>
                        <div className="flex items-center gap-2 text-[14px] text-gray-500">
                            <span>9:30</span>
                            <span>|</span>
                            <span>{newsItem.date}</span>
                            <span>|</span>
                            <span>72289 lượt xem</span>
                        </div>
                    </div>
                </div>

                {/* Featured Image */}
                <div className="relative w-full aspect-1289/859 rounded-[15px] overflow-hidden mb-12 shadow-lg">
                    <Image
                        src={newsItem.image}
                        alt={newsItem.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="flex flex-col lg:flex-row gap-12 max-w-[1100px] mx-auto">
                    <div className="hidden lg:flex flex-col gap-6 sticky top-24 h-fit shrink-0">
                        <button className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm flex items-center justify-center transition-colors group">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-blue-600">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm flex items-center justify-center transition-colors group">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-red-500">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm flex items-center justify-center transition-colors group">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-blue-600">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <div
                            className="prose text-2xl prose-lg max-w-none text-black prose-headings:font-bold prose-headings:text-black prose-p:text-black prose-strong:text-black prose-li:text-black prose-a:text-blue-600 hover:prose-a:text-blue-800"
                            dangerouslySetInnerHTML={{ __html: newsItem.content || `<p>${newsItem.excerpt}</p>` }}
                        />

                        {!newsItem.content && (
                            <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-100 italic text-gray-500 text-center">
                                Nội dung chi tiết bài viết đang được cập nhật...
                            </div>
                        )}

                        {/* Rating Section */}
                        <div className="mt-16 pt-8 border-t border-gray-200">
                            <h3 className="text-5xl font-bold text-black mb-4">Đánh giá bài viết</h3>
                            <div className="flex items-center gap-4">
                                {/* Stars */}
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth="1">
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                        </svg>
                                    ))}
                                </div>
                                {/* Rating Info */}
                                <div className="flex items-center gap-3 text-xl">
                                    <span className="font-semibold text-gray-600">Điểm: 5.0</span>
                                    <span className="text-gray-400">25 lượt bình chọn</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Popular News Section */}
            <PopularNews
                excludeId={newsItem.id}
                maxWidth="mx-16"
                showPadding={false}
            />
        </main>
    );
}
