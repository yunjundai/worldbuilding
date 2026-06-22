import urllib.request, json

titles = ['Great Wall of China', 'Tokyo Tower', 'Taj Mahal', 'Eiffel Tower', 'Leaning Tower of Pisa', 'Big Ben', 'Statue of Liberty', 'Christ the Redeemer (statue)', 'Machu Picchu', 'Great Pyramid of Giza', 'Sydney Opera House', 'Table Mountain']

for t in titles:
    url = f'https://en.wikipedia.org/api/rest_v1/page/summary/{t.replace(" ", "_")}'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        data = json.loads(res.read())
        print(f"{t}: {data.get('thumbnail', {}).get('source', 'NO IMAGE')}")
    except Exception as e:
        print(f'{t}: Error {e}')
