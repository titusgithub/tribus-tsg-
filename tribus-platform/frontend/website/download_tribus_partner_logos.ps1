# Tribus TSG partner-logo downloader
# Run from PowerShell. Downloads SVG logo candidates from LogoAPI.sh.
# Review each downloaded logo before publishing; a source may return a favicon or fallback mark.

$ErrorActionPreference = "Continue"
$root = Join-Path $PSScriptRoot "tribus-partner-logos"
New-Item -ItemType Directory -Force -Path $root | Out-Null

$partners = @(
    @{ Name = "Carrefour"; File = "carrefour.svg"; Domain = "carrefour.com" },
    @{ Name = "LC Waikiki"; File = "lc-waikiki.svg"; Domain = "lcwaikiki.com" },
    @{ Name = "ORCA"; File = "orca.svg"; Domain = "orcahome.co.ke" },
    @{ Name = "Decathlon"; File = "decathlon.svg"; Domain = "decathlon.com" },
    @{ Name = "Holiday Inn"; File = "holiday-inn.svg"; Domain = "ihg.com" },
    @{ Name = "Coca-Cola Beverages Africa"; File = "coca-cola.svg"; Domain = "coca-colacompany.com" },
    @{ Name = "CARE"; File = "care.svg"; Domain = "care.org" },
    @{ Name = "International Monetary Fund"; File = "imf.svg"; Domain = "imf.org" },
    @{ Name = "Centum"; File = "centum.svg"; Domain = "centum.co.ke" },
    @{ Name = "SABIS"; File = "sabis.svg"; Domain = "sabis.net" },
    @{ Name = "Africa Crest Education Holdings"; File = "africa-crest.svg"; Domain = "" },
    @{ Name = "Fairview Hotel"; File = "fairview-hotel.svg"; Domain = "fairviewhotel.co.ke" },
    @{ Name = "European Union"; File = "european-union.svg"; Domain = "europa.eu" },
    @{ Name = "Vipingo Development Limited"; File = "vipingo-development.svg"; Domain = "vipingodevelopment.com" },
    @{ Name = "Australian High Commission, Kenya"; File = "australian-high-commission.svg"; Domain = "kenya.embassy.gov.au" },
    @{ Name = "Two Rivers"; File = "two-rivers.svg"; Domain = "tworivers.co.ke" },
    @{ Name = "Haco"; File = "haco.svg"; Domain = "haco.co.ke" },
    @{ Name = "e.KRAAL"; File = "e-kraal.svg"; Domain = "" },
    @{ Name = "The World Bank"; File = "world-bank.svg"; Domain = "worldbank.org" },
    @{ Name = "IFAD"; File = "ifad.svg"; Domain = "ifad.org" },
    @{ Name = "IOM - UN Migration"; File = "iom.svg"; Domain = "iom.int" },
    @{ Name = "Pearl Marina"; File = "pearl-marina.svg"; Domain = "pearlmarina.co.ug" }
)

$report = foreach ($partner in $partners) {
    if ([string]::IsNullOrWhiteSpace($partner.Domain)) {
        [pscustomobject]@{ Organization = $partner.Name; Domain = ""; Status = "Needs verified website domain"; File = "" }
        continue
    }

    $url = "https://logoapi.sh/$($partner.Domain).svg"
    $destination = Join-Path $root $partner.File
    try {
        $response = Invoke-WebRequest -Uri $url -TimeoutSec 25 -Headers @{ "User-Agent" = "Mozilla/5.0 TribusTSGLogoDownloader/1.0" }
        $svg = [string]$response.Content
        $fallback = $false
        if ($response.Headers["X-Logo-Fallback"] -or $svg -match '(?i)fallback|favicon|logo not found') { $fallback = $true }

        if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 300 -and $svg -match '(?i)<svg' -and -not $fallback) {
            [System.IO.File]::WriteAllText($destination, $svg, [System.Text.UTF8Encoding]::new($false))
            [pscustomobject]@{ Organization = $partner.Name; Domain = $partner.Domain; Status = "Downloaded - visually verify"; File = $partner.File }
        } else {
            [pscustomobject]@{ Organization = $partner.Name; Domain = $partner.Domain; Status = "No verified logo returned"; File = "" }
        }
    } catch {
        [pscustomobject]@{ Organization = $partner.Name; Domain = $partner.Domain; Status = "Download failed: $($_.Exception.Message)"; File = "" }
    }
}

$report | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $root "download-report.csv")
$readme = @"
TRIBUS TSG PARTNER LOGOS

These are logo candidates fetched by domain. They are not guaranteed to be official customer/client marks.
Open every SVG and verify that it is the correct organization and current brand before using it.
Do not use a favicon, generated placeholder, or unrelated company logo as a client logo.

Some organizations require a verified domain before downloading:
- Africa Crest Education Holdings
- e.KRAAL

Use official brand/media pages for any missing or incorrect logo.
See download-report.csv for the result of each request.
"@
Set-Content -Path (Join-Path $root "README.txt") -Value $readme -Encoding UTF8

$zip = Join-Path $PSScriptRoot "tribus-partner-logos.zip"
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path (Join-Path $root "*") -DestinationPath $zip -Force

Write-Host ""
Write-Host "Finished. Review the report and inspect every SVG:"
Write-Host $root
Write-Host "ZIP: $zip"
Write-Host ""
Write-Host "Downloaded files are candidates only; verify them before publishing."
