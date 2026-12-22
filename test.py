import urllib.request, urllib.error

SITE = "https://YOUR-SITE.netlify.app"
KEY = "YOUR-API-KEY"

req = urllib.request.Request(SITE + "/v1/gstin?q=sample", headers={"x-api-key": KEY})
try:
    with urllib.request.urlopen(req) as res:
        print(res.status, res.read().decode())
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
