Add-Type -AssemblyName System.Drawing

foreach ($size in @(16, 48, 128)) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = 'AntiAlias'
    $g.Clear([System.Drawing.Color]::FromArgb(30, 30, 46))

    $penW = [Math]::Max(1, [int]($size * 0.1))
    $pad = [int]($size * 0.15)
    $rect = New-Object System.Drawing.Rectangle($pad, $pad, ($size - 2 * $pad), ($size - 2 * $pad))

    $greenColor = [System.Drawing.Color]::FromArgb(166, 227, 161)
    $pen = New-Object System.Drawing.Pen($greenColor, $penW)
    $g.DrawEllipse($pen, $rect)

    $brush = New-Object System.Drawing.SolidBrush($greenColor)
    $halfRect = New-Object System.Drawing.Rectangle($pad, $pad, [int](($size - 2 * $pad) / 2), ($size - 2 * $pad))
    $g.SetClip($halfRect)
    $g.FillEllipse($brush, $rect)
    $g.ResetClip()

    $g.Dispose()
    $outPath = Join-Path $PSScriptRoot "icons\icon$size.png"
    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Created icon${size}.png"
}
