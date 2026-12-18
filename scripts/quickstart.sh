#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="142"
SKILL_SLUG="ads-landing-page-cro-teardown"
REPO_URL="https://github.com/vbc-official/ads-landing-page-cro-teardown.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "URL Landing Page & Mẫu quảng cáo dẫn vào" "Đường link trang đích thực tế và nội dung/hình ảnh mẫu quảng cáo đang chạy (để kiểm tra Message Match)."
  printf '  - %s: %s\n' "Dữ liệu hành vi hiện tại" "Tỷ lệ chuyển đổi (CR), Bounce Rate, tốc độ tải trang (PageSpeed Insights), dữ liệu Heatmap/Scroll Depth (Clarity/Hotjar) nếu có."
  printf '  - %s: %s\n' "Sản phẩm/Dịch vụ & Offer" "Giá bán, ưu đãi, chính sách bảo hành/đổi trả và các câu hỏi khách hay thắc mắc nhất."
  printf '  - %s: %s\n' "Mục tiêu chuyển đổi trên trang" "Mua hàng trực tiếp (Checkout/COD) hay Điền form nhận tư vấn."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo kiểm toán CRO Landing Page chia theo 5 phần (Tốc độ/Mobile, Above-the-Fold, Thuyết phục/Trust, Form/Checkout, Tracking)."
  printf '%s\n' "2. [ ] Bảng đề xuất chỉnh sửa cụ thể (Before -> After) xếp hạng ưu tiên P0, P1, P2."
  printf '%s\n' "3. [ ] Đề xuất viết lại Headline, Sub-headline và Micro-copy dưới nút CTA."
  printf '%s\n' "4. [ ] Checklist nghiệm thu Landing Page trước khi bật chiến dịch quảng cáo."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
