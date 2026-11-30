$ErrorActionPreference='Stop'
$auditFolder=Join-Path (Get-Location) 'docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/spreadsheet'
$auditRows=@();$auditExcel=$null
try {
 $auditExcel=New-Object -ComObject Excel.Application
 $auditExcel.Visible=$false;$auditExcel.DisplayAlerts=$false;$auditExcel.AutomationSecurity=3
 foreach($auditPath in Get-ChildItem -LiteralPath $auditFolder -Filter '*.csv') {
  foreach($auditMode in @('Open','OpenText-UTF8-General')) {
   $auditBook=$null;$auditSheet=$null;$auditCell=$null
   try {
    if($auditMode -eq 'Open') {$auditBook=$auditExcel.Workbooks.Open($auditPath.FullName,0,$true)}
    else {$auditExcel.Workbooks.OpenText($auditPath.FullName,65001,1,1,1,$false,$false,$false,$true,$false,$false);$auditBook=$auditExcel.ActiveWorkbook}
    $auditSheet=$auditBook.Worksheets.Item(1);$auditCell=$auditSheet.Cells.Item(2,4)
    $auditRows += [pscustomobject]@{file=$auditPath.Name;path=$auditMode;excel_version=$auditExcel.Version;build=$auditExcel.Build;columns=$auditSheet.UsedRange.Columns.Count;rows=$auditSheet.UsedRange.Rows.Count;has_formula=$auditCell.HasFormula;value=$auditCell.Value2;formula=$auditCell.Formula;text=$auditCell.Text}
   } catch {$auditRows += [pscustomobject]@{file=$auditPath.Name;path=$auditMode;error=$_.Exception.Message}}
   finally {
    if($null -ne $auditBook){$auditBook.Close($false)}
    foreach($auditCom in @($auditCell,$auditSheet,$auditBook)){if($null -ne $auditCom){[void][Runtime.InteropServices.Marshal]::ReleaseComObject($auditCom)}}
   }
   $auditRows | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $auditFolder 'excel-results.json') -Encoding UTF8
  }
 }
} finally {if($null -ne $auditExcel){$auditExcel.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($auditExcel)}}
