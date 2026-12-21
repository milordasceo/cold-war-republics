#requires -Version 7.0
$ErrorActionPreference = 'Stop'
$groups = [ordered]@{
    'Основы игры' = 'README', 'vision/README', 'vision/onboarding', 'vision/goals', 'vision/victory'
    'Матч и карта' = 'multiplayer/README', 'multiplayer/map', 'multiplayer/time'
    'Хозяйство' = 'economy/README', 'economy/production', 'economy/trade', 'economy/research'
    'Население' = 'citizens/README', 'citizens/population', 'citizens/laws'
    'Соседи и блоки' = 'diplomacy/README', 'diplomacy/influence', 'bots/README', 'bots/decisions'
    'Границы' = 'borders/README', 'borders/buffer-zone', 'borders/customs', 'borders/visibility', 'borders/border-movement', 'borders/illegal-routes', 'borders/conflict-escalation'
    'Оборона' = 'military/README', 'military/operations', '08-military-and-local-conflicts'
    'Проект' = 'roadmap-questions', 'glossary', 'CHANGELOG'
}
$ids = @{}
foreach ($key in $groups.Values | ForEach-Object { $_ }) {
    $path = if ($key -in 'README','CHANGELOG') { "$key.md" } else { "docs/$key.md" }
    $id = if ($key -eq 'README') { 'intro' } else { ($key -replace '^08-', '' -replace '/README$', '' -replace '/', '-').ToLowerInvariant() }
    $ids[$path] = $id
}
$files = Get-ChildItem "$PSScriptRoot/docs" -Recurse -Filter '*.md' -File
if ($files.Count + 2 -ne $ids.Count) { throw 'Update the reading order for the new chapter.' }
function Render([string]$source) {
    $html = (ConvertFrom-Markdown -InputObject $source).Html
    $html = $html -replace ' id="[^"]*"', ''
    $html -replace 'href="([^"]+\.md)"', {
        $target = [IO.Path]::GetFullPath($_.Groups[1].Value, $base)
        $doc = [IO.Path]::GetRelativePath($PSScriptRoot, $target).Replace('\','/')
        if (!$ids.ContainsKey($doc)) { throw "Broken link in $path to $doc" }
        'href="#' + $ids[$doc] + '"'
    }
}
$chapters = foreach ($group in $groups.Keys) {
    foreach ($key in $groups[$group]) {
        $path = if ($key -in 'README','CHANGELOG') { "$key.md" } else { "docs/$key.md" }
        $id = $ids[$path]
        $file = Join-Path $PSScriptRoot $path
        $base = Split-Path $file
        $parts = [IO.File]::ReadAllText($file).ReplaceLineEndings("`n") -split '<!-- /?guide -->'
        if ($parts.Count -ne 3 -or $parts[1].Trim() -notmatch '^## ([^\n]+)\n') { throw "Missing chapter: $path" }
        $title = [Net.WebUtility]::HtmlEncode($Matches[1])
        $ru = $parts[1].Trim() -replace '^## [^\n]+\n', ''
        $ru = $ru -replace '(?m)^### ', '## ' -replace '(?m)^\[Открыть справочник для телефона\].*$', ''
        $body = Render $ru
        $english = Render ($parts[2].Trim() -replace '^---\s*','')
        $enTitle = [Net.WebUtility]::HtmlEncode($parts[0].Trim().TrimStart('# '))
        $source = "https://github.com/milordasceo/cold-war-republics/blob/main/$path"
@"
<article id="$id" data-group="$group">
<h1 tabindex="-1">$title</h1>
<div class="chapter">
$body</div>
<details class="original"><summary>Английская версия · $enTitle</summary>
<div lang="en">$english</div>
</details>
<a class="source" href="$source">Исходный файл на GitHub ↗</a>
</article>
"@
    }
}
$template = [IO.File]::ReadAllText("$PSScriptRoot/guide.html")
if (!$template.Contains('<!-- chapters -->')) { throw 'Missing insertion point' }
$page = $template.Replace('<!-- chapters -->', ($chapters -join "`n"))
[IO.File]::WriteAllText("$PSScriptRoot/index.html", $page.ReplaceLineEndings("`n"))
Write-Host "Built $($chapters.Count) chapters."
