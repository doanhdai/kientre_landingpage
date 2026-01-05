import Link from "next/link";
import Image from "next/image";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
            <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    {/* Placeholder for Logo */}
                    <Image src="/logo/logo_kientre.png" alt="Kiến Trẻ Logo" width={150} height={150} className="object-contain" />
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/about" className="text-2xl font-medium text-gray-600 hover:text-blue-600 transition-colors uppercase">
                        Giới thiệu
                    </Link>
                    <Link href="/programs" className="text-2xl font-medium text-gray-600 hover:text-blue-600 transition-colors uppercase">
                        Chương trình
                    </Link>
                    <Link href="/news" className="text-2xl font-medium text-blue-600 hover:text-blue-700 transition-colors uppercase border-b-2 border-blue-600 pb-1">
                        Tin tức
                    </Link>
                    <Link href="/achievements" className="text-2xl font-medium text-gray-600 hover:text-blue-600 transition-colors uppercase">
                        Thành tích
                    </Link>
                </nav>

                {/* Auth Button */}
                <div className="flex items-center">
                    <button className="bg-[#2F5FFF] hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-xl font-medium transition-all shadow-md hover:shadow-lg uppercase tracking-wide">
                        Đăng nhập
                    </button>
                </div>
            </div>
        </header>
    );
}
