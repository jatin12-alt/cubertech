# Fix asset loading by moving asset-fallback.js to head and removing async from bundle.js

$projectsPath = "c:\Dev\cuberto.com\cuberto.com\projects"
$projects = Get-ChildItem -Path $projectsPath -Directory

foreach ($project in $projects) {
    $indexFile = Join-Path $project.FullName "index.html"
    
    if (Test-Path $indexFile) {
        Write-Host "Processing: $($project.Name)" -ForegroundColor Cyan
        
        $content = Get-Content $indexFile -Raw
        
        # 1. Remove asset-fallback script from end of body (before </body>)
        $content = $content -replace '<script src="/assets/js/asset-fallback\.js"><\/script>', ''
        
        # 2. Add asset-fallback script to head (before </head>)
        # But only if it's not already there
        if ($content -notlike '*asset-fallback*') {
            $content = $content -replace '(</head>)', "`n<script src=`"/assets/js/asset-fallback.js`"></script>`n`$1"
        }
        
        # 3. Remove async from first bundle.js to ensure it loads before assets try
        # Replace first occurrence of bundle.js async with just bundle.js
        $bundlePattern = 'src="../../assets/js/bundle\.js" async=""'
        $bundleReplacement = 'src="../../assets/js/bundle.js"'
        
        $bundleCount = ([regex]::Matches($content, [regex]::Escape($bundlePattern))).Count
        
        if ($bundleCount -gt 0) {
            # Replace only the first occurrence
            $firstIndex = $content.IndexOf($bundlePattern)
            if ($firstIndex -ne -1) {
                $content = $content.Substring(0, $firstIndex) + $bundleReplacement + $content.Substring($firstIndex + $bundlePattern.Length)
            }
        }
        
        # Save the file
        Set-Content -Path $indexFile -Value $content -Encoding UTF8
        Write-Host "✓ Fixed: $($project.Name)" -ForegroundColor Green
    }
}

Write-Host "`nAll projects updated!`n" -ForegroundColor Green
