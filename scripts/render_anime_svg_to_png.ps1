$edgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$imgDir = "d:\Substitution for grade 6\public\images\story"

for ($i = 1; $i -le 8; $i++) {
    $svgFile = Join-Path $imgDir "slide$i.svg"
    $pngFile = Join-Path $imgDir "slide$i.png"
    if (Test-Path $svgFile) {
        $htmlContent = "<html><body style='margin:0;padding:0;background:#fff8ed;'><img src='file:///$($svgFile.Replace('\','/'))' style='width:1200px;height:800px;'/></body></html>"
        $tempHtml = Join-Path $imgDir "temp_slide$i.html"
        Set-Content -Path $tempHtml -Value $htmlContent
        & "$edgePath" --headless --disable-gpu --window-size=1200,800 --screenshot="$pngFile" "file:///$($tempHtml.Replace('\','/'))"
        Remove-Item $tempHtml -Force
        Write-Host "Snapshot Anime PNG: $pngFile"
    }
}
