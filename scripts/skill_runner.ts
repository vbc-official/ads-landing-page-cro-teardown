import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
