$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$order = @(
  'docs/igra/chto-eto.md', 'docs/igra/chto-delaesh.md', 'docs/igra/odin-zahod.md',
  'docs/match/start-i-karta.md', 'docs/match/vremya.md',
  'docs/granica/polosa.md', 'docs/granica/dvizhenie-i-zahvat.md', 'docs/granica/obzor-i-tajnye-puti.md',
  'docs/ekonomika/hozyaistvo.md', 'docs/lyudi/zhizn.md', 'docs/sosedi/otnosheniya.md',
  'docs/armiya/davlenie.md', 'docs/pobeda/cel-i-obuchenie.md', 'docs/pobeda/chto-ne-soshlos.md'
)
$names = @{
  'chto-eto' = 'Игра'; 'chto-delaesh' = 'Игра'; 'odin-zahod' = 'Игра'
  'start-i-karta' = 'Матч'; 'vremya' = 'Матч'
  'polosa' = 'Граница'; 'dvizhenie-i-zahvat' = 'Граница'; 'obzor-i-tajnye-puti' = 'Граница'
  'hozyaistvo' = 'Хозяйство'; 'zhizn' = 'Люди'; 'otnosheniya' = 'Соседи'; 'davlenie' = 'Граница'
  'cel-i-obuchenie' = 'Победа'; 'chto-ne-soshlos' = 'Победа'
}
$ids = @{}
foreach ($path in $order) { $ids[$path] = [IO.Path]::GetFileNameWithoutExtension($path) }
if ((Get-ChildItem docs -Recurse -Filter *.md).Count -ne $order.Count) { throw 'В сборке перечислен не каждый файл.' }
$chapters = foreach ($path in $order) {
  $id = $ids[$path]
  $dir = Split-Path $path
  $html = (ConvertFrom-Markdown -LiteralPath $path).Html -replace ' id="[^"]*"', ''
  $html = [regex]::Replace($html, 'href="([^"]+\.md)"', {
    $target = [IO.Path]::GetFullPath((Join-Path $dir $args[0].Groups[1].Value))
    $rel = [IO.Path]::GetRelativePath($PSScriptRoot, $target).Replace('\', '/')
    if (-not $ids.ContainsKey($rel)) { throw "Нет главы для ссылки $rel" }
    'href="#' + $ids[$rel] + '"'
  })
  $title = [regex]::Match($html, '(?s)^<h1>(.*?)</h1>').Groups[1].Value
  $html = $html.Substring($html.IndexOf('</h1>') + 5)
  $html = '<p class="where">' + $names[$id] + '</p><h1>' + $title + '</h1>' + $html
  if ($id -eq 'start-i-karta') {
    $html += '<div class="note"><p>Нажми республику. Рамка означает человека, цвет показывает соседей. Крайние в ряду тоже граничат. Это схема соседства, не утверждённая карта.</p><div id="seats" class="seats"></div><p id="seat-out"></p></div>'
  }
  "<article id=`"$id`">$html</article>"
}
$template = [IO.File]::ReadAllText("$PSScriptRoot/site.html")
if ($template -notlike '*<!-- chapters -->*') { throw 'Нет места для глав.' }
[IO.File]::WriteAllText("$PSScriptRoot/index.html", $template.Replace('<!-- chapters -->', ($chapters -join "`n")).ReplaceLineEndings("`n"))
Write-Host "Собрано глав: $($chapters.Count)"
