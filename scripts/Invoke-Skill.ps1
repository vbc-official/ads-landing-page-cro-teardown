<#
.SYNOPSIS
PowerShell runner for standalone skill repository ads-landing-page-cro-teardown.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ads-landing-page-cro-teardown'
)

$ErrorActionPreference = 'Stop'
$SkillId = '142'
$SkillSlug = 'ads-landing-page-cro-teardown'
$RepoUrl = 'https://github.com/vbc-official/ads-landing-page-cro-teardown.git'

$RequiredInputs = @(
    @{ Field = 'URL Landing Page & Mẫu quảng cáo dẫn vào'; Detail = 'Đường link trang đích thực tế và nội dung/hình ảnh mẫu quảng cáo đang chạy (để kiểm tra Message Match).' },
    @{ Field = 'Dữ liệu hành vi hiện tại'; Detail = 'Tỷ lệ chuyển đổi (CR), Bounce Rate, tốc độ tải trang (PageSpeed Insights), dữ liệu Heatmap/Scroll Depth (Clarity/Hotjar) nếu có.' },
    @{ Field = 'Sản phẩm/Dịch vụ & Offer'; Detail = 'Giá bán, ưu đãi, chính sách bảo hành/đổi trả và các câu hỏi khách hay thắc mắc nhất.' },
    @{ Field = 'Mục tiêu chuyển đổi trên trang'; Detail = 'Mua hàng trực tiếp (Checkout/COD) hay Điền form nhận tư vấn.' }
)
$Checklist = @(
    'Báo cáo kiểm toán CRO Landing Page chia theo 5 phần (Tốc độ/Mobile, Above-the-Fold, Thuyết phục/Trust, Form/Checkout, Tracking).',
    'Bảng đề xuất chỉnh sửa cụ thể (Before -> After) xếp hạng ưu tiên P0, P1, P2.',
    'Đề xuất viết lại Headline, Sub-headline và Micro-copy dưới nút CTA.',
    'Checklist nghiệm thu Landing Page trước khi bật chiến dịch quảng cáo.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Kiểm toán CRO Landing Page tăng tỷ lệ chuyển đổi mua hàng'
            Category = 'Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
