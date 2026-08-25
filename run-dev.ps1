$env:Path = "C:\Users\User\node-v20.18.0-win-x64;" + $env:Path
Write-Host "Node.js & npm loaded successfully!" -ForegroundColor Green
Write-Host "Starting Mehrima Shop Dashboard..." -ForegroundColor Magenta
npm run dev
