# Fix asset loading issues by moving asset-fallback.js earlier in document

$projectsPath = "c:\Dev\cuberto.com\cuberto.com\projects"
$projects = Get-ChildItem -Path $projectsPath -Directory

foreach ($project in $projects) {
    $indexFile = Join-Path $project.FullName "index.html"
    
    if (Test-Path $indexFile) {
        Write-Host "Processing: $($project.Name)" -ForegroundColor Cyan
        
        $content = Get-Content $indexFile -Raw
        
        # Remove asset-fallback script from end of body
        $content = $content -replace '<script src="/assets/js/asset-fallback\.js"><\/script>', ''
        
        # Add asset-fallback script to head if not already present
        if ($content -notlike '*<script src="/assets/js/asset-fallback.js"*') {
            $content = $content -replace '(</head>)', "<script src=`"/assets/js/asset-fallback.js`"></script>`n`$1"
        }
        
        # Save the file
        Set-Content -Path $indexFile -Value $content -Encoding UTF8 -NoNewline
        Write-Host "Fixed: $($project.Name)" -ForegroundColor Green
    }
}

Write-Host "All projects updated!" -ForegroundColor Green
