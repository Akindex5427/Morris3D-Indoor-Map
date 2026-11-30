$ErrorActionPreference = 'Stop'
$probeRoot = Join-Path (Get-Location) 'docs/spatial-analysis-phase1/stage-5/review-evidence/excel-control'
$probeResults = @()
$probeExcel = $null
try {
  $probeExcel = New-Object -ComObject Excel.Application
  $probeExcel.Visible = $false
  $probeExcel.DisplayAlerts = $false
  $probeExcel.AutomationSecurity = 3
  foreach ($probeFile in Get-ChildItem -LiteralPath $probeRoot -Filter '*.csv') {
    $probeBook = $null
    try {
      $probeBook = $probeExcel.Workbooks.Open($probeFile.FullName, 0, $true)
      $probeSheet = $probeBook.Worksheets.Item(1)
      $probeCell = $probeSheet.Cells.Item(2,4)
      $probeResults += [pscustomobject]@{file=$probeFile.Name;excel_version=$probeExcel.Version;columns=$probeSheet.UsedRange.Columns.Count;has_formula=$probeCell.HasFormula;formula=$probeCell.Formula;value=$probeCell.Value2;text=$probeCell.Text}
    } finally {
      if ($null -ne $probeBook) { $probeBook.Close($false) }
    }
  }
  $probeResults | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $probeRoot 'results.json') -Encoding UTF8
} catch {
  $_ | Out-String | Set-Content -LiteralPath (Join-Path $probeRoot 'execution-error.log') -Encoding UTF8
  throw
} finally {
  if ($null -ne $probeExcel) { $probeExcel.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($probeExcel) }
}
