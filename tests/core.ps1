$ErrorActionPreference='Stop'
Add-Type -TypeDefinition ((Get-Content "$PSScriptRoot/../assets/unity/GameCore.cs" -Raw) + (Get-Content "$PSScriptRoot/Check.cs" -Raw))
[GameDevMaster.Verify]::Run()
Write-Output 'C# core passed (standalone)'
