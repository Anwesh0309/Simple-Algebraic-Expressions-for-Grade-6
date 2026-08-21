Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$htmlFile = "d:\Substitution for grade 6\scripts\render_slides_canvas.html"
$outDir = "d:\Substitution for grade 6\public\images\story"

$form = New-Object System.Windows.Forms.Form
$form.Width = 1260
$form.Height = 860
$wb = New-Object System.Windows.Forms.WebBrowser
$wb.Width = 1240
$wb.Height = 840
$wb.ScrollBarsEnabled = $false
$form.Controls.Add($wb)

$wb.Navigate($htmlFile)

while ($wb.ReadyState -ne [System.Windows.Forms.WebBrowserReadyState]::Complete) {
    [System.Windows.Forms.Application]::DoEvents()
    Start-Sleep -Milliseconds 100
}
Start-Sleep -Milliseconds 500

for ($i = 1; $i -le 8; $i++) {
    $bmp = New-Object System.Drawing.Bitmap(1200, 800)
    $rect = New-Object System.Drawing.Rectangle(0, 0, 1200, 800)
    $wb.DrawToBitmap($bmp, $rect)
    $outPath = Join-Path $outDir "slide$i.png"
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Exported HD Canvas PNG: $outPath"
}

$form.Dispose()
