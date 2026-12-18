#!/usr/bin/env python3
"""Python runner and input validator for ads-landing-page-cro-teardown."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "142",
  "slug": "ads-landing-page-cro-teardown",
  "title": "Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng",
  "description": "Thực hiện kiểm toán toàn diện (CRO Teardown) trang đích bán hàng/thu Lead trên cả Mobile và Desktop: tối ưu vùng Above-the-Fold, tốc độ tải trang, cấu trúc thuyết phục, bằng chứng xã hội và ma sát thanh toán/điền form.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "URL Landing Page & Mẫu quảng cáo dẫn vào",
      "detail": "Đường link trang đích thực tế và nội dung/hình ảnh mẫu quảng cáo đang chạy (để kiểm tra Message Match)."
    },
    {
      "field": "Dữ liệu hành vi hiện tại",
      "detail": "Tỷ lệ chuyển đổi (CR), Bounce Rate, tốc độ tải trang (PageSpeed Insights), dữ liệu Heatmap/Scroll Depth (Clarity/Hotjar) nếu có."
    },
    {
      "field": "Sản phẩm/Dịch vụ & Offer",
      "detail": "Giá bán, ưu đãi, chính sách bảo hành/đổi trả và các câu hỏi khách hay thắc mắc nhất."
    },
    {
      "field": "Mục tiêu chuyển đổi trên trang",
      "detail": "Mua hàng trực tiếp (Checkout/COD) hay Điền form nhận tư vấn."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra tốc độ tải trang và hiển thị trên In-App Browser Mobile",
      "actions": [
        "Đo tốc độ Mobile trên PageSpeed Insights: kiểm tra ảnh nặng chưa nén (chuyển sang WebP), font/script chặn hiển thị khiến người dùng phải chờ > 3 giây.",
        "Mở trực tiếp URL trên trình duyệt tích hợp của Facebook/TikTok App (In-App Browser) để kiểm tra lỗi vỡ khung, nút CTA bị che khuất hoặc popup chắn màn hình."
      ]
    },
    {
      "stepTitle": "Đánh giá 5 giây đầu (Above-the-Fold) và Message Match",
      "actions": [
        "Kiểm tra sự đồng bộ (Message Match): Tiêu đề (H1) và ưu đãi trên trang đích có khớp 100% với lời hứa trên mẫu quảng cáo không.",
        "Đảm bảo màn hình đầu tiên trên Mobile hiển thị đủ 4 yếu tố: Headline nêu lợi ích chính, Sub-headline làm rõ đối tượng/giá trị, Ảnh/Video sản phẩm thật và 1 nút CTA tương phản cao."
      ]
    },
    {
      "stepTitle": "Rà soát luồng thuyết phục, Social Proof và xử lý rào cản (Anxiety)",
      "actions": [
        "Kiểm tra cấu trúc nội dung: Vấn đề -> Giải pháp & Cơ chế hoạt động -> Lợi ích nổi bật -> Bằng chứng xã hội (Review có ảnh thật, video khách hàng, số liệu/chứng nhận).",
        "Đặt cam kết giảm rủi ro (Đổi trả miễn phí, Kiểm tra hàng trước khi thanh toán, Bảo mật thông tin) ngay sát nút CTA/Form."
      ]
    },
    {
      "stepTitle": "Tối ưu ma sát Form đăng ký và Luồng thanh toán (Checkout Friction)",
      "actions": [
        "Cắt giảm trường thông tin thừa trong Form (chỉ giữ Họ tên + SĐT + Chọn gói/Nhu cầu); dùng nút chọn (Radio/Pill) thay vì gõ tay trên điện thoại.",
        "Thêm thanh Sticky CTA Bar cố định dưới đáy màn hình Mobile để khách có thể bấm đặt hàng/tư vấn ở bất kỳ độ sâu cuộn trang nào."
      ]
    },
    {
      "stepTitle": "Tổng hợp báo cáo Teardown và xếp hạng ưu tiên P0/P1/P2",
      "actions": [
        "Phân loại các lỗi phát hiện theo tác động x độ dễ sửa: P0 (lỗi kỹ thuật/tốc độ/broken CTA - sửa ngay), P1 (Above-the-fold, Form, Offer), P2 (nâng cấp hình ảnh/copy phụ).",
        "Đề xuất 2-3 giả thuyết A/B Test trên Landing Page để đo lường mức tăng Conversion Rate thực tế."
      ]
    }
  ],
  "rules": [
    "Tốc độ tải trang Mobile mục tiêu (LCP) <= 2.5 giây (mỗi giây chậm thêm làm giảm 7%-15% tỷ lệ chuyển đổi từ Ads).",
    "Số trường thông tin tối ưu cho Form thu Lead trên Mobile: <= 3-4 trường bắt buộc.",
    "Tỷ lệ chuyển đổi tham chiếu (Benchmark): E-commerce Landing Page 1.5%-3.5%; Lead Gen Landing Page 5%-15% (tùy ngành)."
  ],
  "pitfalls": [
    "Thiết kế Landing Page chỉ đẹp trên màn hình máy tính (Desktop), khi mở trên điện thoại thì chữ quá nhỏ, ảnh tràn lề và nút CTA bị đẩy xuống tận màn hình thứ 3.",
    "Quảng cáo nói 'Giảm 50% duy nhất hôm nay' nhưng bấm vào Landing Page lại hiện giá gốc hoặc bài viết giới thiệu chung chung.",
    "Gắn quá nhiều link điều hướng (Menu đầu trang, icon mạng xã hội, link bài viết khác) làm khách bấm đi mất khỏi phễu chốt đơn."
  ],
  "checklist": [
    "Báo cáo kiểm toán CRO Landing Page chia theo 5 phần (Tốc độ/Mobile, Above-the-Fold, Thuyết phục/Trust, Form/Checkout, Tracking).",
    "Bảng đề xuất chỉnh sửa cụ thể (Before -> After) xếp hạng ưu tiên P0, P1, P2.",
    "Đề xuất viết lại Headline, Sub-headline và Micro-copy dưới nút CTA.",
    "Checklist nghiệm thu Landing Page trước khi bật chiến dịch quảng cáo."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
