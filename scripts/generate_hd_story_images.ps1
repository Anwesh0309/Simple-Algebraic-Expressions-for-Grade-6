Add-Type -AssemblyName System.Drawing

$imgDir = "d:\Substitution for grade 6\public\images\story"
if (!(Test-Path $imgDir)) { New-Item -ItemType Directory -Path $imgDir }

function Draw-HDRoundedRect {
    param ($graphics, $brush, $pen, $x, $y, $w, $h, $r)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc($x, $y, $r*2, $r*2, 180, 90)
    $path.AddArc($x + $w - $r*2, $y, $r*2, $r*2, 270, 90)
    $path.AddArc($x + $w - $r*2, $y + $h - $r*2, $r*2, $r*2, 0, 90)
    $path.AddArc($x, $y + $h - $r*2, $r*2, $r*2, 90, 90)
    $path.CloseFigure()
    if ($brush -ne $null) { $graphics.FillPath($brush, $path) }
    if ($pen -ne $null) { $graphics.DrawPath($pen, $path) }
}

function Generate-HDStorySlide {
    param (
        [string]$OutFile,
        [string]$Title,
        [string]$Formula,
        [string]$Description,
        [int]$SlideNum
    )

    $width = 1200
    $height = 800
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # 1. Sci-Fi Radial/Linear Dark Background
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(0, 0)),
        (New-Object System.Drawing.Point($width, $height)),
        [System.Drawing.Color]::FromArgb(255, 19, 9, 50),
        [System.Drawing.Color]::FromArgb(255, 9, 3, 26)
    )
    $g.FillRectangle($bgBrush, 0, 0, $width, $height)

    # 2. Particle Sparks in Background
    $rng = New-Object System.Random($SlideNum * 77)
    for ($p=0; $p -lt 40; $p++) {
        $px = $rng.Next(20, $width - 20)
        $py = $rng.Next(20, $height - 20)
        $ps = $rng.Next(3, 10)
        $pAlpha = $rng.Next(50, 180)
        $pBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($pAlpha, 192, 132, 252))
        $g.FillEllipse($pBrush, $px, $py, $ps, $ps)
    }

    # 3. Outer Glassmorphic Border Card
    $cardFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(220, 27, 18, 70))
    $cardPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 192, 132, 252), 4)
    Draw-HDRoundedRect -graphics $g -brush $cardFill -pen $cardPen -x 30 -y 30 -w 1140 -h 740 -r 30

    # 4. Top Header Banner
    $hdrFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 39, 27, 86))
    $hdrPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 3)
    Draw-HDRoundedRect -graphics $g -brush $hdrFill -pen $hdrPen -x 60 -y 55 -w 1080 -h 85 -r 20

    $sfCenter = New-Object System.Drawing.StringFormat
    $sfCenter.Alignment = [System.Drawing.StringAlignment]::Center
    $sfCenter.LineAlignment = [System.Drawing.StringAlignment]::Center

    $fontTitle = New-Object System.Drawing.Font("Segoe UI", 34, [System.Drawing.FontStyle]::Bold)
    $brushGold = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 179, 1))
    $brushWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $brushCyan = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
    $brushPurple = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 192, 132, 252))
    $brushDarkP = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 59, 7, 100))
    $brushEmerald = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))
    $brushRed = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 244, 63, 94))

    $g.DrawString($Title, $fontTitle, $brushWhite, (New-Object System.Drawing.RectangleF(60, 55, 1080, 85)), $sfCenter)

    # 5. Left & Right Persona Badges (Mika & Byte)
    # Mika Badge (Top Left Inside Header)
    $badgeMika = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
    Draw-HDRoundedRect -graphics $g -brush $badgeMika -pen $hdrPen -x 80 -y 67 -w 160 -h 60 -r 15
    $fontBadge = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("👧 MIKA", $fontBadge, $brushGold, (New-Object System.Drawing.RectangleF(80, 67, 160, 60)), $sfCenter)

    # Byte Badge (Top Right Inside Header)
    $badgeByte = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 3, 105, 161))
    $penCyan = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 56, 189, 248), 2)
    Draw-HDRoundedRect -graphics $g -brush $badgeByte -pen $penCyan -x 960 -y 67 -w 160 -h 60 -r 15
    $g.DrawString("🤖 BYTE", $fontBadge, $brushCyan, (New-Object System.Drawing.RectangleF(960, 67, 160, 60)), $sfCenter)

    # 6. Central Interactive Graphic Workspace
    $wsFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 19, 9, 50))
    $wsPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 168, 85, 247), 3)
    Draw-HDRoundedRect -graphics $g -brush $wsFill -pen $wsPen -x 60 -y 160 -w 1080 -h 480 -r 25

    $fontBig = New-Object System.Drawing.Font("Segoe UI", 68, [System.Drawing.FontStyle]::Bold)
    $fontMed = New-Object System.Drawing.Font("Segoe UI", 28, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Bold)

    if ($SlideNum -eq 1) {
        # Slide 1: Mika's Mystery Energy Box x
        $boxFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
        $boxPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 254, 240, 138), 6)
        Draw-HDRoundedRect -graphics $g -brush $boxFill -pen $boxPen -x 450 -y 230 -w 300 -h 280 -r 30

        $fontX = New-Object System.Drawing.Font("Segoe UI", 120, [System.Drawing.FontStyle]::Bold)
        $g.DrawString("x", $fontX, $brushDarkP, (New-Object System.Drawing.RectangleF(450, 230, 300, 280)), $sfCenter)

        $g.DrawString("⚡ SECRET UNKNOWN ENERGY = x ⚡", $fontMed, $brushGold, (New-Object System.Drawing.RectangleF(60, 540, 1080, 70)), $sfCenter)
    }
    elseif ($SlideNum -eq 2) {
        # Slide 2: Adding Power Cells (x + 7)
        # Box x
        $boxFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
        Draw-HDRoundedRect -graphics $g -brush $boxFill -pen $null -x 140 -y 240 -w 220 -h 220 -r 25
        $fontX = New-Object System.Drawing.Font("Segoe UI", 90, [System.Drawing.FontStyle]::Bold)
        $g.DrawString("x", $fontX, $brushDarkP, (New-Object System.Drawing.RectangleF(140, 240, 220, 220)), $sfCenter)

        # Plus Sign
        $g.DrawString("+", $fontBig, $brushCyan, (New-Object System.Drawing.RectangleF(400, 240, 100, 220)), $sfCenter)

        # 7 Battery Cells
        $batFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 27, 75))
        Draw-HDRoundedRect -graphics $g -brush $batFill -pen $penCyan -x 540 -y 220 -w 500 -h 260 -r 25

        $cellBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 234, 179, 8))
        for ($i=0; $i -lt 7; $i++) {
            $cx = 575 + ($i % 4)*110
            $cy = 250 + [Math]::Floor($i / 4)*100
            Draw-HDRoundedRect -graphics $g -brush $cellBrush -pen $null -x $cx -y $cy -w 85 -h 70 -r 12
        }
        $g.DrawString("7 EXTRA POWER CELLS", $fontSub, $brushCyan, (New-Object System.Drawing.RectangleF(540, 430, 500, 40)), $sfCenter)
    }
    elseif ($SlideNum -eq 3) {
        # Slide 3: Multiple Power Cores (4x)
        for ($i=0; $i -lt 4; $i++) {
            $cy = 200 + $i*95
            $cFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
            Draw-HDRoundedRect -graphics $g -brush $cFill -pen $null -x 160 -y $cy -w 400 -h 75 -r 18
            $g.DrawString("Power Core (x)", $fontMed, $brushDarkP, (New-Object System.Drawing.RectangleF(160, $cy, 400, 75)), $sfCenter)
        }

        $g.DrawString("=", $fontBig, $brushCyan, (New-Object System.Drawing.RectangleF(600, 280, 100, 200)), $sfCenter)

        # Result 4x
        $rFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
        $rPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 4)
        Draw-HDRoundedRect -graphics $g -brush $rFill -pen $rPen -x 740 -y 230 -w 280 -h 280 -r 30
        $g.DrawString("4x", $fontBig, $brushGold, (New-Object System.Drawing.RectangleF(740, 260, 280, 160)), $sfCenter)
        $g.DrawString("4 MULTIPLIED BY x", $fontSub, $brushCyan, (New-Object System.Drawing.RectangleF(740, 430, 280, 60)), $sfCenter)
    }
    elseif ($SlideNum -eq 4) {
        # Slide 4: Subtracting Energy (3x - 2)
        for ($i=0; $i -lt 3; $i++) {
            $cy = 230 + $i*100
            $cFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
            Draw-HDRoundedRect -graphics $g -brush $cFill -pen $null -x 140 -y $cy -w 360 -h 80 -r 18
            $g.DrawString("Power Core (x)", $fontMed, $brushDarkP, (New-Object System.Drawing.RectangleF(140, $cy, 360, 80)), $sfCenter)
        }

        $g.DrawString("−2", $fontBig, $brushRed, (New-Object System.Drawing.RectangleF(540, 280, 140, 180)), $sfCenter)

        # Display Console
        $pFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 136, 19, 55))
        $pPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 253, 164, 175), 4)
        Draw-HDRoundedRect -graphics $g -brush $pFill -pen $pPen -x 720 -y 230 -w 320 -h 280 -r 30
        $g.DrawString("3x − 2", $fontBig, $brushGold, (New-Object System.Drawing.RectangleF(720, 270, 320, 140)), $sfCenter)
        $g.DrawString("DRAINED TOTAL", $fontSub, $brushWhite, (New-Object System.Drawing.RectangleF(720, 430, 320, 60)), $sfCenter)
    }
    elseif ($SlideNum -eq 5) {
        # Slide 5: Bracketed Gear Groups 2(x + 3)
        $g.DrawString("(", $fontBig, $brushGold, (New-Object System.Drawing.RectangleF(100, 260, 100, 240)), $sfCenter)

        $bFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 27, 75))
        Draw-HDRoundedRect -graphics $g -brush $bFill -pen $penCyan -x 200 -y 240 -w 340 -h 240 -r 25
        $g.DrawString("Gear Pod 1: x + 3", $fontMed, $brushCyan, (New-Object System.Drawing.RectangleF(200, 240, 340, 240)), $sfCenter)

        $g.DrawString("+", $fontBig, $brushCyan, (New-Object System.Drawing.RectangleF(560, 260, 80, 240)), $sfCenter)

        Draw-HDRoundedRect -graphics $g -brush $bFill -pen $penCyan -x 660 -y 240 -w 340 -h 240 -r 25
        $g.DrawString("Gear Pod 2: x + 3", $fontMed, $brushCyan, (New-Object System.Drawing.RectangleF(660, 240, 340, 240)), $sfCenter)

        $g.DrawString(")", $fontBig, $brushGold, (New-Object System.Drawing.RectangleF(1020, 260, 100, 240)), $sfCenter)
    }
    elseif ($SlideNum -eq 6) {
        # Slide 6: The Grand Unboxing (x = 5 -> 27)
        $boxFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 119, 6))
        Draw-HDRoundedRect -graphics $g -brush $boxFill -pen $null -x 140 -y 230 -w 320 -h 280 -r 30
        $fontX = New-Object System.Drawing.Font("Segoe UI", 85, [System.Drawing.FontStyle]::Bold)
        $g.DrawString("x = 5", $fontX, $brushDarkP, (New-Object System.Drawing.RectangleF(140, 230, 320, 280)), $sfCenter)

        # Right Evaluation Board
        $calcBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 78, 59))
        $calcPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 52, 211, 153), 4)
        Draw-HDRoundedRect -graphics $g -brush $calcBg -pen $calcPen -x 520 -y 210 -w 520 -h 320 -r 30

        $g.DrawString("Expression: 4x + 7", $fontMed, $brushWhite, (New-Object System.Drawing.RectangleF(520, 230, 520, 60)), $sfCenter)
        $g.DrawString("Substitute 4 × (5) + 7", $fontMed, $brushGold, (New-Object System.Drawing.RectangleF(520, 300, 520, 60)), $sfCenter)
        $g.DrawString("TOTAL = 27!", $fontBig, $brushEmerald, (New-Object System.Drawing.RectangleF(520, 380, 520, 120)), $sfCenter)
    }
    elseif ($SlideNum -eq 7) {
        # Slide 7: Twin Variables & Formulas P = 2(l+b) & 3a-2b
        $pBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 27, 75))
        Draw-HDRoundedRect -graphics $g -brush $pBg -pen $penCyan -x 120 -y 230 -w 440 -h 280 -r 25
        $g.DrawString("P = 2(l + b)", $fontBig, $brushCyan, (New-Object System.Drawing.RectangleF(120, 260, 440, 120)), $sfCenter)
        $g.DrawString("If l = 8, b = 4 => P = 24", $fontMed, $brushGold, (New-Object System.Drawing.RectangleF(120, 390, 440, 80)), $sfCenter)

        $penPurp = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 192, 132, 252), 3)
        Draw-HDRoundedRect -graphics $g -brush $pBg -pen $penPurp -x 620 -y 230 -w 440 -h 280 -r 25
        $g.DrawString("3a − 2b", $fontBig, $brushPurple, (New-Object System.Drawing.RectangleF(620, 260, 440, 120)), $sfCenter)
        $g.DrawString("If a = 10, b = 3 => 24", $fontMed, $brushGold, (New-Object System.Drawing.RectangleF(620, 390, 440, 80)), $sfCenter)
    }
    elseif ($SlideNum -eq 8) {
        # Slide 8: Substitution City Unlocked! 🏆
        $tBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 76, 29, 149))
        $tPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 5)
        Draw-HDRoundedRect -graphics $g -brush $tBg -pen $tPen -x 300 -y 210 -w 600 -h 320 -r 30

        $g.DrawString("🏆", $fontBig, $brushGold, (New-Object System.Drawing.RectangleF(300, 230, 600, 120)), $sfCenter)
        $g.DrawString("SUBSTITUTION MASTER!", $fontTitle, $brushGold, (New-Object System.Drawing.RectangleF(300, 350, 600, 80)), $sfCenter)
        $g.DrawString("SUBSTITUTION CITY POWER GRID 100%", $fontSub, $brushCyan, (New-Object System.Drawing.RectangleF(300, 440, 600, 60)), $sfCenter)
    }

    # 7. Bottom Formula Pill
    $bPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 179, 1), 3)
    Draw-HDRoundedRect -graphics $g -brush $hdrFill -pen $bPen -x 160 -y 665 -w 880 -h 75 -r 20
    $fontBanner = New-Object System.Drawing.Font("Segoe UI", 26, [System.Drawing.FontStyle]::Bold)
    $g.DrawString($Formula, $fontBanner, $brushGold, (New-Object System.Drawing.RectangleF(160, 665, 880, 75)), $sfCenter)

    # Save PNG File
    $outPath = Join-Path $imgDir $OutFile
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    Write-Host "Generated HD Image: $outPath"
}

Generate-HDStorySlide -OutFile "slide1.png" -Title "Mika's Mystery Energy Box" -Formula "Unknown Energy = x" -Description "Letter x represents secret energy" -SlideNum 1
Generate-HDStorySlide -OutFile "slide2.png" -Title "Adding Power Cells ➕" -Formula "Expression: x + 7" -Description "Adding cells to unknown" -SlideNum 2
Generate-HDStorySlide -OutFile "slide3.png" -Title "Multiple Power Cores 🔋🔋" -Formula "Expression: 4x" -Description "4 multiplied by x" -SlideNum 3
Generate-HDStorySlide -OutFile "slide4.png" -Title "Subtracting Energy ➖" -Formula "Expression: 3x − 2" -Description "Subtracted power total" -SlideNum 4
Generate-HDStorySlide -OutFile "slide5.png" -Title "Bracketed Gear Groups ⚙️" -Formula "Expression: 2(x + 3)" -Description "Grouped gear assemblies" -SlideNum 5
Generate-HDStorySlide -OutFile "slide6.png" -Title "The Grand Unboxing 🔓" -Formula "Substitution: 4(5) + 7 = 27" -Description "Value calculated" -SlideNum 6
Generate-HDStorySlide -OutFile "slide7.png" -Title "Twin Variables & Formulas 🏙️" -Formula "Formulas: P = 2(l + b) & 3a − 2b" -Description "Dual variable substitution" -SlideNum 7
Generate-HDStorySlide -OutFile "slide8.png" -Title "Substitution City Unlocked! 🏆" -Formula "Master Architect Certified 100%" -Description "Full mastery" -SlideNum 8
