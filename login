curl.exe -i -X POST "https://carepoint-healthcare-app.vercel.app/api/login" -H "Content-Type: application/json" -H "Accept: application/json" -d "{\"email\":\"carepoint.task16.20261212@example.com\",\"password\":\"CarePointDemo#2026\"}"
HTTP/1.1 200 OK
Cache-Control: no-store
Content-Length: 155
Content-Type: application/json
Date: Sat, 12 Dec 2026 18:10:33 GMT
Server: Vercel
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Vercel-Cache: MISS
X-Vercel-Id: sin1::iad1::4jg94-1797099032445-0afa9f7d8353

{"message":"Login successful.","user":{"role":"Patient","name":"Coursera Test User","email":"carepoint.task16.20261212@example.com","phone":"03000000000"}}