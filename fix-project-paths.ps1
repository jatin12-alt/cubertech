# Fix paths in all project index.html files
$root = "c:\Dev\cuberto.com\cuberto.com"
$projectsDir = Join-Path $root "projects"
$projects = Get-ChildItem -Path $projectsDir -Directory

foreach ($project in $projects) {
    $indexFile = Join-Path $project.FullName "index.html"
    if (Test-Path $indexFile) {
        Write-Host "Fixing paths in $($project.Name)..."
        $content = Get-Content $indexFile -Raw
        
        # 1. Fix asset-fallback.js path to be relative (../../assets/...)
        # It might be /assets/ or ../../assets/ already, but we want to ensure it's correct and in the right place.
        # Let's remove any existing script tag for it first.
        $content = $content -replace '<script src=".*?asset-fallback\.js"></script>', ''
        
        # 2. Add it back to the head (after meta tags or before </head>)
        if ($content -match '<head>') {
            $content = $content -replace '<head>', "<head>`n    <script src=`"../../assets/js/asset-fallback.js`"></script>"
        }
        
        # 3. Fix any absolute /assets/ paths to relative ../../assets/
        $content = $content -replace '"/assets/', '"../../assets/'
        
        # 4. Fix bundle.js loading: remove async from the first occurrence to ensure it's ready
        $bundlePattern = 'src="../../assets/js/bundle\.js" async=""'
        $bundleReplacement = 'src="../../assets/js/bundle.js"'
        if ($content -match [regex]::Escape($bundlePattern)) {
            $firstMatch = [regex]::Match($content, [regex]::Escape($bundlePattern))
            $content = $content.Remove($firstMatch.Index, $firstMatch.Length).Insert($firstMatch.Index, $bundleReplacement)
        }

        # 5. Remove any duplicate bundle.js tags
        # If there are still bundle.js tags with async, they might be duplicates
        # But we should be careful not to break things. 
        # Actually, let's just leave it for now unless we are sure.
        
        # Save with UTF8 encoding
        [IO.File]::WriteAllText($indexFile, $content)
    }
}

Write-Host "All project paths fixed!"
