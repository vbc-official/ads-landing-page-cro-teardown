# Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-landing-page-cro-teardown` | **Giấy phép:** MIT

Thực hiện kiểm toán toàn diện (CRO Teardown) trang đích bán hàng/thu Lead trên cả Mobile và Desktop: tối ưu vùng Above-the-Fold, tốc độ tải trang, cấu trúc thuyết phục, bằng chứng xã hội và ma sát thanh toán/điền form.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Quảng cáo có CTR cao và CPC rẻ, người dùng bấm vào Landing Page nhiều nhưng tỷ lệ chuyển đổi (Conversion Rate) dưới 1% hoặc tỷ lệ thoát trang (Bounce Rate) > 75%.
- Chuẩn bị ra mắt trang đích cho chiến dịch lớn và muốn rà soát toàn bộ lỗi UI/UX, nội dung thuyết phục trước khi đổ ngân sách Ads.
- Tỷ lệ chuyển đổi trên thiết bị di động (Mobile - chiếm 85%-95% traffic Ads) thấp hơn hẳn so với Desktop.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-landing-page-cro-teardown` để thực hiện: Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nguyên lý Conversion Rate Optimization (CRO): Mô hình LIFT (Value Proposition, Relevance, Clarity, Urgency, Anxiety, Distraction).
- Chuẩn Core Web Vitals của Google (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1) ảnh hưởng trực tiếp tới tỷ lệ rớt traffic trước khi trang kịp hiển thị.
- Nghuyên tắc Mobile-First Design: 90% người dùng từ Meta/TikTok mở trang qua In-App Browser trên màn hình dọc.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **URL Landing Page & Mẫu quảng cáo dẫn vào** | Đường link trang đích thực tế và nội dung/hình ảnh mẫu quảng cáo đang chạy (để kiểm tra Message Match). |
| **Dữ liệu hành vi hiện tại** | Tỷ lệ chuyển đổi (CR), Bounce Rate, tốc độ tải trang (PageSpeed Insights), dữ liệu Heatmap/Scroll Depth (Clarity/Hotjar) nếu có. |
| **Sản phẩm/Dịch vụ & Offer** | Giá bán, ưu đãi, chính sách bảo hành/đổi trả và các câu hỏi khách hay thắc mắc nhất. |
| **Mục tiêu chuyển đổi trên trang** | Mua hàng trực tiếp (Checkout/COD) hay Điền form nhận tư vấn. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "URL Landing Page & Mẫu quảng cáo dẫn vào": "<Đường link trang đích thực tế và nội dung/hình ả>",
  "Dữ liệu hành vi hiện tại": "<Tỷ lệ chuyển đổi (CR), Bounce Rate, tốc độ tải t>",
  "Sản phẩm/Dịch vụ & Offer": "<Giá bán, ưu đãi, chính sách bảo hành/đổi trả và >",
  "Mục tiêu chuyển đổi trên trang": "<Mua hàng trực tiếp (Checkout/COD) hay Điền form >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra tốc độ tải trang và hiển thị trên In-App Browser Mobile
  - Đo tốc độ Mobile trên PageSpeed Insights: kiểm tra ảnh nặng chưa nén (chuyển sang WebP), font/script chặn hiển thị khiến người dùng phải chờ > 3 giây.
  - Mở trực tiếp URL trên trình duyệt tích hợp của Facebook/TikTok App (In-App Browser) để kiểm tra lỗi vỡ khung, nút CTA bị che khuất hoặc popup chắn màn hình.

### Bước 2: Đánh giá 5 giây đầu (Above-the-Fold) và Message Match
  - Kiểm tra sự đồng bộ (Message Match): Tiêu đề (H1) và ưu đãi trên trang đích có khớp 100% với lời hứa trên mẫu quảng cáo không.
  - Đảm bảo màn hình đầu tiên trên Mobile hiển thị đủ 4 yếu tố: Headline nêu lợi ích chính, Sub-headline làm rõ đối tượng/giá trị, Ảnh/Video sản phẩm thật và 1 nút CTA tương phản cao.

### Bước 3: Rà soát luồng thuyết phục, Social Proof và xử lý rào cản (Anxiety)
  - Kiểm tra cấu trúc nội dung: Vấn đề -> Giải pháp & Cơ chế hoạt động -> Lợi ích nổi bật -> Bằng chứng xã hội (Review có ảnh thật, video khách hàng, số liệu/chứng nhận).
  - Đặt cam kết giảm rủi ro (Đổi trả miễn phí, Kiểm tra hàng trước khi thanh toán, Bảo mật thông tin) ngay sát nút CTA/Form.

### Bước 4: Tối ưu ma sát Form đăng ký và Luồng thanh toán (Checkout Friction)
  - Cắt giảm trường thông tin thừa trong Form (chỉ giữ Họ tên + SĐT + Chọn gói/Nhu cầu); dùng nút chọn (Radio/Pill) thay vì gõ tay trên điện thoại.
  - Thêm thanh Sticky CTA Bar cố định dưới đáy màn hình Mobile để khách có thể bấm đặt hàng/tư vấn ở bất kỳ độ sâu cuộn trang nào.

### Bước 5: Tổng hợp báo cáo Teardown và xếp hạng ưu tiên P0/P1/P2
  - Phân loại các lỗi phát hiện theo tác động x độ dễ sửa: P0 (lỗi kỹ thuật/tốc độ/broken CTA - sửa ngay), P1 (Above-the-fold, Form, Offer), P2 (nâng cấp hình ảnh/copy phụ).
  - Đề xuất 2-3 giả thuyết A/B Test trên Landing Page để đo lường mức tăng Conversion Rate thực tế.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tốc độ tải trang Mobile mục tiêu (LCP) <= 2.5 giây (mỗi giây chậm thêm làm giảm 7%-15% tỷ lệ chuyển đổi từ Ads).
- Số trường thông tin tối ưu cho Form thu Lead trên Mobile: <= 3-4 trường bắt buộc.
- Tỷ lệ chuyển đổi tham chiếu (Benchmark): E-commerce Landing Page 1.5%-3.5%; Lead Gen Landing Page 5%-15% (tùy ngành).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Thiết kế Landing Page chỉ đẹp trên màn hình máy tính (Desktop), khi mở trên điện thoại thì chữ quá nhỏ, ảnh tràn lề và nút CTA bị đẩy xuống tận màn hình thứ 3.
- [!] Quảng cáo nói 'Giảm 50% duy nhất hôm nay' nhưng bấm vào Landing Page lại hiện giá gốc hoặc bài viết giới thiệu chung chung.
- [!] Gắn quá nhiều link điều hướng (Menu đầu trang, icon mạng xã hội, link bài viết khác) làm khách bấm đi mất khỏi phễu chốt đơn.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo kiểm toán CRO Landing Page chia theo 5 phần (Tốc độ/Mobile, Above-the-Fold, Thuyết phục/Trust, Form/Checkout, Tracking).
- [ ] Bảng đề xuất chỉnh sửa cụ thể (Before -> After) xếp hạng ưu tiên P0, P1, P2.
- [ ] Đề xuất viết lại Headline, Sub-headline và Micro-copy dưới nút CTA.
- [ ] Checklist nghiệm thu Landing Page trước khi bật chiến dịch quảng cáo.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-landing-page-cro-teardown.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-landing-page-cro-teardown` (Windows) hoặc `~/.gemini/config/plugins/ads-landing-page-cro-teardown` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-landing-page-cro-teardown/` vào `.agents/skills/ads-landing-page-cro-teardown` hoặc `.claude/skills/ads-landing-page-cro-teardown`.

### Cấu trúc tệp trong Repository
```text
ads-landing-page-cro-teardown/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-landing-page-cro-teardown/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
