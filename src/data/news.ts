export interface NewsItem {
    id: number;
    title: string;
    category: string;
    date: string;
    image: string;
    excerpt: string;
    isDark: boolean;
    content?: string; // HTML content for detail page
}

export const NEWS_ITEMS: NewsItem[] = [
    {
        id: 1,
        title: "Toàn bộ danh sách trường tiên tiến hội nhập quốc tế tại TP.HCM",
        category: "New",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=800&auto=format&fit=crop",
        excerpt: "Danh sách các trường thực hiện mô hình trường tiên tiến, hội nhập quốc tế tại TP.HCM năm học 2025-2026.",
        isDark: false,
        content: `
            <p>TP.HCM hiện có nhiều trường học thực hiện mô hình trường tiên tiến, hội nhập quốc tế. Đây là những trường được đầu tư cơ sở vật chất hiện đại, chương trình học tăng cường tiếng Anh, tin học và các hoạt động kỹ năng sống.</p>
            <p>Mục tiêu của mô hình này là đào tạo ra những công dân toàn cầu, có khả năng hội nhập và cạnh tranh trong môi trường quốc tế. Các trường này thường có sĩ số lớp thấp, giáo viên được tuyển chọn kỹ lưỡng và phương pháp giảng dạy tiên tiến.</p>
            <h3>Danh sách các trường tiêu biểu</h3>
            <ul>
                <li>Trường THPT Chuyên Lê Hồng Phong</li>
                <li>Trường THPT Chuyên Trần Đại Nghĩa</li>
                <li>Trường THPT Nguyễn Thượng Hiền</li>
                <li>Trường THCS Nguyễn Du (Quận 1)</li>
            </ul>
            <p>Phụ huynh quan tâm có thể tham khảo thông tin chi tiết trên trang web của Sở Giáo dục và Đào tạo TP.HCM hoặc liên hệ trực tiếp với các trường để được tư vấn.</p>
        `
    },
    {
        id: 2,
        title: "Bỏ túi kinh nghiệm thi vào lớp 6 Trần Đại Nghĩa giúp con tự tin",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
        excerpt: "Kỳ thi khảo sát năng lực vào lớp 6 trường Trần Đại Nghĩa luôn là một thử thách lớn. Bài viết chia sẻ những kinh nghiệm quý báu giúp con tự tin vượt qua.",
        isDark: false,
        content: "<p>Nội dung chi tiết cho bài viết số 2...</p>"
    },
    {
        id: 3,
        title: "Ôn luyện Toán TIMO từ A–Z: Lộ trình học thông minh cho học sinh",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
        excerpt: "Kỳ thi Toán quốc tế TIMO đang ngày càng phổ biến. Hãy cùng tìm hiểu lộ trình ôn luyện hiệu quả từ A-Z.",
        isDark: false,
        content: "<p>Nội dung chi tiết cho bài viết số 3...</p>"
    },
    {
        id: 4,
        title: "Danh sách các kỳ thi Toán quốc tế cho học sinh tiểu học phổ biến nhất",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=800&auto=format&fit=crop",
        excerpt: "Tổng hợp các kỳ thi Toán quốc tế uy tín dành cho học sinh tiểu học tại Việt Nam.",
        isDark: false,
        content: "<p>Nội dung chi tiết cho bài viết số 4...</p>"
    },
    {
        id: 5,
        title: "Phương pháp giúp trẻ yêu thích môn Toán ngay từ nhỏ",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
        excerpt: "Làm thế nào để khơi gợi niềm đam mê Toán học cho trẻ? Cùng khám phá những phương pháp đơn giản mà hiệu quả.",
        isDark: false,
        content: "<p>Nội dung chi tiết cho bài viết số 5...</p>"
    },
    {
        id: 6,
        title: "Tầm quan trọng của kỹ năng mềm đối với học sinh thời đại 4.0",
        category: "",
        date: "16/07/2025",
        image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop",
        excerpt: "Bên cạnh kiến thức văn hóa, kỹ năng mềm đóng vai trò then chốt trong sự thành công của trẻ trong tương lai.",
        isDark: false,
        content: "<p>Nội dung chi tiết cho bài viết số 6...</p>"
    }
];
