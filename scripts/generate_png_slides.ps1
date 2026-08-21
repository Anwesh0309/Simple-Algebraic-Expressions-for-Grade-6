Add-Type -AssemblyName System.Drawing

$imgDir = "d:\Substitution for grade 6\public\images"
if (!(Test-Path $imgDir)) { New-Item -ItemType Directory -Path $imgDir }

function Create-SlidePNG {
    param (
        [string]$Filename,
        [string]$Title,
        [string]$Formula,
        [string]$Subtitle,
        [string]$ThemeColor, # "gold", "cyan", "red", "emerald", "purple"
        [int]$SlideNum
    )

    $width = 1200
    $height = 800
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # 1. Dark Tech Background Gradient
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(0, 0)),
        (New-Object System.Drawing.Point($width, $height)),
        [System.Drawing.Color]::FromArgb(255, 19, 9, 50),
        [System.Drawing.Color]::FromArgb(255, 11, 4, 32)
    )
    $g.FillRectangle($bgBrush, 0, 0, $width, $height)

    # 2. Glowing Tech Grid Lines
    $gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(40, 168, 85, 247), 1)
    for ($x = 0; $x -lt $width; $x += 100) { $g.DrawLine($gridPen, $x, 0, $x, $height) }
    for ($y = 0; $y -lt $height; $y += 100) { $g.DrawLine($gridPen, 0, $y, $width, $y) }

    # 3. Outer Glowing Card Frame
    $frameBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(40, 40)),
        (New-Object System.Drawing.Point(1160, 760)),
        [System.Drawing.Color]::FromArgb(255, 30, 16, 78),
        [System.Drawing.Color]::FromArgb(255, 20, 10, 52)
    )
    $framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 192, 132, 252), 4)
    $rect = New-Object System.Drawing.Rectangle(40, 40, 1120, 720)
    $g.FillRectangle($frameBrush, $rect)
    $g.DrawRectangle($framePen, $rect)

    # 4. Slide Badge (Top Left)
    $badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
    $badgePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 2)
    $g.FillRectangle($badgeBrush, 70, 70, 220, 50)
    $g.DrawRectangle($badgePen, 70, 70, 220, 50)
    
    $badgeFont = New-Object System.Drawing.Font("Arial", 16, [System.Drawing.FontStyle]::Bold)
    $badgeTextBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 253, 224, 71))
    $g.DrawString("SLIDE $SlideNum OF 8", $badgeFont, $badgeTextBrush, 90, 82)

    # 5. Slide Title (Top Center)
    $titleFont = New-Object System.Drawing.Font("Arial", 36, [System.Drawing.FontStyle]::Bold)
    $titleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($Title, $titleFont, $titleBrush, 600, 75, $sf)

    # 6. Central Graphic Display Box based on SlideNum
    $cardRect = New-Object System.Drawing.Rectangle(120, 160, 960, 440)
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(230, 15, 8, 42))
    $cardPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 56, 189, 248), 3)
    $g.FillRectangle($cardBg, $cardRect)
    $g.DrawRectangle($cardPen, $cardRect)

    # Theme Specific Drawing Inside Central Graphic
    $fontBig = New-Object System.Drawing.Font("Arial", 72, [System.Drawing.FontStyle]::Bold)
    $fontMed = New-Object System.Drawing.Font("Arial", 32, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font("Arial", 22, [System.Drawing.FontStyle]::Bold)

    $goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 179, 1))
    $cyanBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
    $redBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 244, 63, 94))
    $emeraldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))
    $darkPurp = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 59, 7, 100))

    if ($SlideNum -eq 1) {
        # Mystery Box x
        $boxRect = New-Object System.Drawing.Rectangle(460, 220, 280, 280)
        $boxFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
        $boxPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 254, 240, 138), 6)
        $g.FillRectangle($boxFill, $boxRect)
        $g.DrawRectangle($boxPen, $boxRect)
        
        $xFont = New-Object System.Drawing.Font("Arial", 120, [System.Drawing.FontStyle]::Bold)
        $darkPurp = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 59, 7, 100))
        $g.DrawString("x", $xFont, $darkPurp, 600, 280, $sf)
        
        $g.DrawString("MYSTERY ENERGY BOX", $fontSub, $goldBrush, 600, 520, $sf)
    }
    elseif ($SlideNum -eq 2) {
        # x + 7
        # Box x
        $boxRect = New-Object System.Drawing.Rectangle(200, 260, 200, 200)
        $boxFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
        $g.FillRectangle($boxFill, $boxRect)
        $xFont = New-Object System.Drawing.Font("Arial", 80, [System.Drawing.FontStyle]::Bold)
        $darkPurp = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 59, 7, 100))
        $g.DrawString("x", $xFont, $darkPurp, 300, 310, $sf)

        # Plus Sign
        $g.DrawString("+", $fontBig, $cyanBrush, 480, 310, $sf)

        # 7 Battery Cluster
        $batRect = New-Object System.Drawing.Rectangle(560, 260, 440, 200)
        $batBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 27, 75))
        $batPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 56, 189, 248), 3)
        $g.FillRectangle($batBg, $batRect)
        $g.DrawRectangle($batPen, $batRect)

        $cellFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 234, 179, 8))
        for ($i=0; $i -lt 7; $i++) {
            $cx = 590 + ($i % 4)*100
            $cy = 285 + [Math]::Floor($i / 4)*80
            $g.FillRectangle($cellFill, $cx, $cy, 70, 55)
        }
        $g.DrawString("7 LOOSE POWER CELLS", $fontSub, $cyanBrush, 780, 490, $sf)
    }
    elseif ($SlideNum -eq 3) {
        # 4x (4 stacked cores)
        for ($i=0; $i -lt 4; $i++) {
            $cy = 210 + $i*80
            $cRect = New-Object System.Drawing.Rectangle(200, $cy, 360, 65)
            $cFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
            $g.FillRectangle($cFill, $cRect)
            $g.DrawString("Power Core (x)", $fontMed, $darkPurp, 380, $cy + 10, $sf)
        }

        # Arrow ->
        $g.DrawString("=", $fontBig, $cyanBrush, 640, 310, $sf)

        # 4x Result
        $rRect = New-Object System.Drawing.Rectangle(740, 250, 240, 220)
        $rFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
        $rPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 4)
        $g.FillRectangle($rFill, $rRect)
        $g.DrawRectangle($rPen, $rRect)
        $g.DrawString("4x", $fontBig, $goldBrush, 860, 300, $sf)
        $g.DrawString("4 MULTIPLIED BY x", $fontSub, $cyanBrush, 860, 420, $sf)
    }
    elseif ($SlideNum -eq 4) {
        # 3x - 2
        for ($i=0; $i -lt 3; $i++) {
            $cy = 230 + $i*85
            $cRect = New-Object System.Drawing.Rectangle(200, $cy, 320, 65)
            $cFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
            $g.FillRectangle($cFill, $cRect)
            $g.DrawString("Power Core (x)", $fontMed, $darkPurp, 360, $cy + 10, $sf)
        }

        # Drain Beam -2
        $g.DrawString("−2", $fontBig, $redBrush, 600, 310, $sf)

        # Console Display 3x - 2
        $pRect = New-Object System.Drawing.Rectangle(700, 240, 300, 240)
        $pFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 136, 19, 55))
        $pPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 253, 164, 175), 4)
        $g.FillRectangle($pFill, $pRect)
        $g.DrawRectangle($pPen, $pRect)
        $g.DrawString("3x − 2", $fontBig, $goldBrush, 850, 300, $sf)
        $g.DrawString("DRAINED TOTAL", $fontSub, [System.Drawing.Brushes]::White, 850, 430, $sf)
    }
    elseif ($SlideNum -eq 5) {
        # 2(x + 3)
        $g.DrawString("(", $fontBig, $goldBrush, 180, 300, $sf)

        $b1 = New-Object System.Drawing.Rectangle(240, 240, 300, 220)
        $bFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 27, 75))
        $g.FillRectangle($bFill, $b1)
        $g.DrawString("Assembly 1: x + 3", $fontSub, $cyanBrush, 390, 330, $sf)

        $g.DrawString("+", $fontBig, $cyanBrush, 600, 300, $sf)

        $b2 = New-Object System.Drawing.Rectangle(660, 240, 300, 220)
        $g.FillRectangle($bFill, $b2)
        $g.DrawString("Assembly 2: x + 3", $fontSub, $cyanBrush, 810, 330, $sf)

        $g.DrawString(")", $fontBig, $goldBrush, 1010, 300, $sf)
    }
    elseif ($SlideNum -eq 6) {
        # Grand Unboxing x = 5 -> 27
        $boxRect = New-Object System.Drawing.Rectangle(180, 240, 280, 240)
        $boxFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
        $g.FillRectangle($boxFill, $boxRect)
        $g.DrawString("x = 5", $fontBig, $darkPurp, 320, 310, $sf)

        # Right Panel
        $calcRect = New-Object System.Drawing.Rectangle(540, 220, 480, 280)
        $calcBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 78, 59))
        $calcPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 52, 211, 153), 4)
        $g.FillRectangle($calcBg, $calcRect)
        $g.DrawRectangle($calcPen, $calcRect)

        $g.DrawString("4x + 7", $fontMed, [System.Drawing.Brushes]::White, 780, 250, $sf)
        $g.DrawString("4 × 5 + 7 = 20 + 7", $fontMed, $goldBrush, 780, 320, $sf)
        $g.DrawString("VALUED AT 27!", $fontBig, $emeraldBrush, 780, 390, $sf)
    }
    elseif ($SlideNum -eq 7) {
        # Twin Variables P = 2(l+b) & 3a - 2b
        $p1 = New-Object System.Drawing.Rectangle(180, 230, 400, 260)
        $pBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 27, 75))
        $pPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 56, 189, 248), 3)
        $g.FillRectangle($pBg, $p1)
        $g.DrawRectangle($pPen, $p1)
        $g.DrawString("P = 2(l + b)", $fontMed, $cyanBrush, 380, 270, $sf)
        $g.DrawString("If l = 8, b = 4 => P = 24", $fontSub, $goldBrush, 380, 370, $sf)

        $p2 = New-Object System.Drawing.Rectangle(620, 230, 400, 260)
        $pPen2 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 192, 132, 252), 3)
        $g.FillRectangle($pBg, $p2)
        $g.DrawRectangle($pPen2, $p2)
        $g.DrawString("3a − 2b", $fontMed, [System.Drawing.Brushes]::Orchid, 820, 270, $sf)
        $g.DrawString("If a = 10, b = 3 => 24", $fontSub, $goldBrush, 820, 370, $sf)
    }
    elseif ($SlideNum -eq 8) {
        # Substitution Master 🏆
        $tRect = New-Object System.Drawing.Rectangle(360, 220, 480, 280)
        $tBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
        $tPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 5)
        $g.FillRectangle($tBg, $tRect)
        $g.DrawRectangle($tPen, $tRect)

        $g.DrawString("🏆", $fontBig, $goldBrush, 600, 250, $sf)
        $g.DrawString("100% MASTERY!", $fontMed, $goldBrush, 600, 370, $sf)
        $g.DrawString("SUBSTITUTION ARCHITECT", $fontSub, $cyanBrush, 600, 440, $sf)
    }

    # 7. Bottom Formula Banner Pill
    $bannerRect = New-Object System.Drawing.Rectangle(200, 630, 800, 80)
    $bannerFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
    $bannerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 3)
    $g.FillRectangle($bannerFill, $bannerRect)
    $g.DrawRectangle($bannerPen, $bannerRect)

    $bannerFont = New-Object System.Drawing.Font("Arial", 30, [System.Drawing.FontStyle]::Bold)
    $g.DrawString($Formula, $bannerFont, $goldBrush, 600, 650, $sf)

    # Save Bitmap to PNG
    $outPath = Join-Path $imgDir $Filename
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    Write-Host "Generated $outPath"
}

Create-SlidePNG -Filename "story_slide1.png" -Title "Mika's Mystery Energy Box" -Formula "Mystery Variable x" -Subtitle "Unknown quantity inside" -ThemeColor "gold" -SlideNum 1
Create-SlidePNG -Filename "story_slide2.png" -Title "Adding Power Cells ➕" -Formula "Expression: x + 7" -Subtitle "Adding to unknown" -ThemeColor "cyan" -SlideNum 2
Create-SlidePNG -Filename "story_slide3.png" -Title "Multiple Power Cores 🔋🔋" -Formula "Expression: 4x" -Subtitle "4 times x" -ThemeColor "gold" -SlideNum 3
Create-SlidePNG -Filename "story_slide4.png" -Title "Subtracting Energy ➖" -Formula "Expression: 3x − 2" -Subtitle "Subtracted total" -ThemeColor "red" -SlideNum 4
Create-SlidePNG -Filename "story_slide5.png" -Title "Bracketed Gear Groups ⚙️" -Formula "Expression: 2(x + 3)" -Subtitle "Grouped terms" -ThemeColor "purple" -SlideNum 5
Create-SlidePNG -Filename "story_slide6.png" -Title "The Grand Unboxing 🔓" -Formula "Substitution: 4(5) + 7 = 27" -Subtitle "Value revealed" -ThemeColor "emerald" -SlideNum 6
Create-SlidePNG -Filename "story_slide7.png" -Title "Twin Variables & Formulas 🏙️" -Formula "Formulas: P = 2(l + b) & 3a − 2b" -Subtitle "Dual variable substitution" -ThemeColor "cyan" -SlideNum 7
Create-SlidePNG -Filename "story_slide8.png" -Title "Substitution City Unlocked! 🏆" -Formula "Master Architect Certified" -Subtitle "Full Mastery" -ThemeColor "gold" -SlideNum 8
