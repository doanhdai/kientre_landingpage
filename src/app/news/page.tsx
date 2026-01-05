import NewsHero from "@/components/sections/NewsHero";
import NewsGrid from "@/components/sections/NewsGrid";
import PopularNews from "@/components/sections/PopularNews";
import FeaturedSection from "@/components/sections/FeaturedSection";
import Image from "next/image";

export default function NewsPage() {
    return (
        <main className="min-h-screen bg-white">
            <NewsHero />

            {/* Featured Image Section */}
            <FeaturedSection />

            <NewsGrid />
            <PopularNews />
        </main>
    );
}
