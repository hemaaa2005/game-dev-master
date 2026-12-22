$ErrorActionPreference = 'Stop'
Add-Type -Path "$PSScriptRoot/../assets/unity/GridSearch.cs"
$cases = ConvertFrom-Json -InputObject ([Console]::In.ReadToEnd())
$invalid = $false
try { [GameDevMaster.GridSearch]::Find([int[]]@(1,-1),2,0,1) | Out-Null }
catch { $invalid = $_.Exception.GetBaseException() -is [ArgumentException] }
if (-not $invalid) { throw 'Expected invalid cost rejection' }
$rows = foreach ($case in $cases) {
    $grid = [int[]]$case.cells
    $a = [GameDevMaster.GridSearch]::Find($grid, $case.width, $case.start, $case.goal, $false)
    $d = [GameDevMaster.GridSearch]::Find($grid, $case.width, $case.start, $case.goal, $true)
    if ($a.Cost -ne $d.Cost) { throw 'A* / Dijkstra mismatch' }
    [pscustomobject]@{ cost=$a.Cost; path=$a.Path }
}
ConvertTo-Json -InputObject @($rows) -Depth 5 -Compress
