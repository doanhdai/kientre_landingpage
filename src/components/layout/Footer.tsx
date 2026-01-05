import Link from "next/link";
import Image from "next/image";

// Footer Data Configuration
const FOOTER_DATA = {
    company: {
        name: "CÔNG TY CỔ PHẦN ĐẦU TƯ GIÁO DỤC KIẾN TRẺ",
        tagline: "Nền tảng giáo dục hàng đầu Việt Nam.",
        phone: "(+84) 866482788",
        email: "contact@kientre.edu.vn",
        taxCode: "0315025103",
    },
    headquarters: {
        title: "Trụ sở chính",
        location: "Kiến Trẻ Bình Thạnh: 36/72 Nguyễn Gia Trí, Phường Thạnh Mỹ Tây, TP. HCM",
    },
    branches: {
        title: "Các chi nhánh khác",
        locations: [
            "Kiến Trẻ Tân Bình: 86/40 Phổ Quang, Phường Tân Sơn Hòa, TP. HCM",
            "Kiến Trẻ Thủ Đức: 86 Ngô Quyền, Phường Tăng Nhơn Phú, TP. Thủ Đức",
            "Kiến Trẻ Tân Phú: 29 Ý Lan, Phường Tân Phú, TP.HCM",
            "Kiến Trẻ Quận 7: 16 Đường Số 36, Phường Tân Hưng, TP.HCM",
            "Kiến Trẻ Quận 10: 436/10 Đường 3/2, Phường Hoà Hưng, TP.HCM",
        ],
    },
    quickLinks: {
        title: "Liên kết nhanh",
        links: [
            { label: "Luyện thi Trần Đại Nghĩa", href: "/" },
            { label: "Olympic toán quốc tế", href: "/" },
            { label: "Thi THPT Quốc Gia", href: "/" },
            { label: "Thi vào lớp 10", href: "/" },
            { label: "Sách tổng hợp", href: "/" },
        ],
    },
    policies: {
        title: "Chính sách",
        links: [
            { label: "Điều khoản sử dụng", href: "/" },
            { label: "Chính sách bảo mật", href: "/" },
            { label: "Chính sách đổi trả", href: "/" },
            { label: "Thi vào lớp 10", href: "/" },
            { label: "Sách tổng hợp", href: "/" },
        ],
    },
};

// Helper function to format location strings
const formatLocation = (location: string) => {
    const [name, ...addressParts] = location.split(":");
    const address = addressParts.join(":");
    return (
        <p>
            <span className="font-bold text-gray-800">{name}:</span>
            <span className="text-gray-600"> {address}</span>
        </p>
    );
};

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="container mx-auto px-4">
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
                    {/* Company Info - Spans 5 columns */}
                    <div className="lg:col-span-5 space-y-6">
                        <Link href="/" className="">
                            <Image src="/logo/logo_kientre.png" alt="Kiến Trẻ Logo" width={450} height={450} className="object-contain" />
                        </Link>

                        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">
                            {FOOTER_DATA.company.name}
                        </h2>
                        <p className="text-gray-600 text-sm">
                            {FOOTER_DATA.company.tagline}
                        </p>

                        <div className="flex flex-col gap-3 text-sm text-gray-700 font-medium">
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 1.25 0 2.45.2 3.57.57.35.13.46.52.23.80l-2.2 2.2z"></path></svg>
                                <span>{FOOTER_DATA.company.phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path></svg>
                                <a href={`mailto:${FOOTER_DATA.company.email}`} className="hover:text-blue-600 transition-colors">{FOOTER_DATA.company.email}</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-black min-w-[20px]">MST:</span>
                                <span>{FOOTER_DATA.company.taxCode}</span>
                            </div>
                        </div>
                    </div>

                    {/* Divider Line */}
                    <div className="lg:col-span-12 border-t-4 border-blue-500 my-4"></div>

                    {/* Locations & Links - Spans 7 columns */}
                    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                        {/* Column 1: Locations */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-gray-800">Hệ thống <span className="font-bold">Kiến Trẻ</span></h3>

                            <div className="space-y-4 text-sm text-gray-600">
                                <div>
                                    <p className="font-bold text-gray-800 mb-1">{FOOTER_DATA.headquarters.title}</p>
                                    <div className="flex gap-2">
                                        <svg className="w-4 h-4 text-black shrink-0 mt-0.5 font-bold text-base" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></svg>
                                        {formatLocation(FOOTER_DATA.headquarters.location)}
                                    </div>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800 mb-1">{FOOTER_DATA.branches.title}</p>
                                    <ul className="space-y-3">
                                        {FOOTER_DATA.branches.locations.map((location, index) => (
                                            <li key={index} className="flex gap-2">
                                                <svg className="w-4 h-4 text-black shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></svg>
                                                {formatLocation(location)}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-gray-800">{FOOTER_DATA.quickLinks.title}</h3>
                            <ul className="space-y-4 text-sm text-gray-600">
                                {FOOTER_DATA.quickLinks.links.map((link, index) => (
                                    <li key={index}>
                                        <Link href={link.href} className="hover:text-blue-600 transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Policies */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-gray-800">{FOOTER_DATA.policies.title}</h3>
                            <ul className="space-y-4 text-sm text-gray-600">
                                {FOOTER_DATA.policies.links.map((link, index) => (
                                    <li key={index}>
                                        <Link href={link.href} className="hover:text-blue-600 transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
