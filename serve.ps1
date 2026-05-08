$port = 8080
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $root) { $root = (Get-Location).Path }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:${port}/")
$listener.Start()

Write-Host ""
Write-Host "  Portfolio Dev Server running at http://localhost:${port}" -ForegroundColor Cyan
Write-Host "  Press Ctrl+C to stop" -ForegroundColor Cyan
Write-Host ""

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".gif"  = "image/gif"
  ".svg"  = "image/svg+xml"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
  ".mp4"  = "video/mp4"
  ".webm" = "video/webm"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    try {
      $urlPath = [System.Uri]::UnescapeDataString($req.Url.LocalPath)
      if ($urlPath -eq "/") { $urlPath = "/index.html" }

      $filePath = Join-Path $root ($urlPath.Replace("/", "\"))

      if (Test-Path $filePath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $ct = "application/octet-stream"
        if ($mimeTypes.ContainsKey($ext)) { $ct = $mimeTypes[$ext] }

        $res.ContentType = $ct
        $res.StatusCode = 200

        # Stream file to response (handles large videos without memory issues)
        $fileInfo = [System.IO.FileInfo]::new($filePath)
        $res.ContentLength64 = $fileInfo.Length
        $fs = [System.IO.File]::OpenRead($filePath)
        try {
          $buffer = New-Object byte[] 65536
          while (($read = $fs.Read($buffer, 0, $buffer.Length)) -gt 0) {
            $res.OutputStream.Write($buffer, 0, $read)
          }
        } catch {
          # Client may abort connection (e.g. video seek); ignore write errors
        } finally {
          $fs.Close()
        }
        Write-Host "  200 $urlPath" -ForegroundColor Green
      } else {
        $res.StatusCode = 404
        $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $res.OutputStream.Write($notFound, 0, $notFound.Length)
        Write-Host "  404 $urlPath" -ForegroundColor Red
      }
    } catch {
      # Silently handle request-level errors (client disconnect, etc.)
      Write-Host "  ERR $($req.Url.LocalPath): $($_.Exception.Message)" -ForegroundColor Yellow
    }

    try { $res.Close() } catch {}
  }
} finally {
  $listener.Stop()
  Write-Host "Stopped." -ForegroundColor Yellow
}
