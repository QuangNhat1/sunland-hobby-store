"""Copy matched product imagery and display names from a local Rex Kaiser checkout."""
import json
import shutil
import sys
from pathlib import Path

reference = Path(sys.argv[1])
source = json.loads((reference / 'src/data/sunland-catalog-2026-12-02.json').read_text())
catalog = json.loads(Path('data/products.json').read_text())
matches = {item['id']: item for item in source['products']}
destination = Path('public/media')
destination.mkdir(parents=True, exist_ok=True)
media = {}
for product in catalog:
    match = matches.get(product['id'])
    if not match:
        continue
    images = []
    gallery = match.get('images', [])
    if product['id'] == '58119484192':
        gallery = [*gallery, *[
            f'/images/editions/black/rex-kaiser-black-{view}.webp'
            for view in ('robot', 'beast', 'car', 'box')
        ]]
    for path in dict.fromkeys([match['image'], *gallery]):
        if not path.startswith('/images/'):
            continue
        asset = reference / 'public' / path.lstrip('/')
        if not asset.is_file():
            continue
        if '/catalog-v1/' in path and f'/{product["id"]}/' not in path:
            continue
        filename = f'{product["id"]}-{asset.name}'
        shutil.copyfile(asset, destination / filename)
        images.append(f'/media/{filename}')
    if not images and match['image'].startswith('https://cf.shopee.vn/file/'):
        images.append(match['image'])
    media[product['id']] = {'name': match['name'], 'sku': match.get('sku') or '', 'images': images}
Path('data/media.json').write_text(json.dumps(media, ensure_ascii=False, indent=2) + '\n')
