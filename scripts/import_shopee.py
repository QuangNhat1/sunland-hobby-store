"""Merge Shopee basic and sales workbooks without exporting prices or stock."""
import argparse
import json
import re
import unicodedata
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

NS = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'


def read_rows(path, kind):
    with ZipFile(path) as book:
        def parse(name):
            info = book.getinfo(name)
            if info.file_size > 20_000_000:
                raise ValueError(f'Worksheet too large: {name}')
            return ET.fromstring(book.read(info))

        def rich_text(element):
            return ''.join(node.text or '' for node in element.iter(NS + 't'))

        shared = []
        if 'xl/sharedStrings.xml' in book.namelist():
            shared = [rich_text(el) for el in parse('xl/sharedStrings.xml')]

        rows = {}
        for row in parse('xl/worksheets/sheet1.xml').iter(NS + 'row'):
            cells = {}
            for cell in row:
                if cell.find(NS + 'f') is not None:
                    continue
                value = cell.findtext(NS + 'v', '')
                if cell.get('t') == 's':
                    value = shared[int(value)]
                elif cell.get('t') == 'inlineStr':
                    value = rich_text(cell)
                cells[re.match(r'[A-Z]+', cell.attrib['r']).group()] = value.strip()
            rows[int(row.attrib['r'])] = cells

    if rows.get(1, {}).get('A') != 'et_title_product_id' or rows.get(2, {}).get('A') != kind:
        raise ValueError(f'Unexpected Shopee {kind} format')
    shop = rows[2].get('D', '')
    if not shop.isdecimal():
        raise ValueError('Shop ID is missing')
    return shop, [cells for number, cells in rows.items() if number >= 7 and cells.get('A')]


def slugify(name):
    ascii_name = unicodedata.normalize('NFKD', name.lower().replace('đ', 'd'))
    ascii_name = ascii_name.encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', ascii_name).strip('-')[:90].rstrip('-')


def import_catalog(basic_file, sales_file):
    shop, basic = read_rows(basic_file, 'basic_info')
    sales_shop, sales = read_rows(sales_file, 'sales_info')
    if shop != sales_shop:
        raise ValueError('Shop IDs differ')

    products = {}
    for row in basic:
        product_id = row['A']
        name = re.sub(r'^\[(?:CÓ SẴN|PRE[- ]?ORDER)\]\s*', '', row.get('C', ''), flags=re.I)
        if not product_id.isdecimal() or not name or product_id in products:
            raise ValueError(f'Invalid or duplicate product ID: {product_id}')
        products[product_id] = {
            'id': product_id, 'name': name,
            'slug': f'{slugify(name)}-{product_id}',
            'sku': row.get('B', ''), 'description': row.get('D', ''),
            'shopee': f'https://shopee.vn/product/{shop}/{product_id}',
            'variants': [],
        }

    seen = set()
    unmatched = set()
    for row in sales:
        product_id = row['A']
        variant_id = row.get('C', '')
        key = (product_id, variant_id)
        if not variant_id.isdecimal() or key in seen:
            raise ValueError(f'Invalid or duplicate variant ID: {key}')
        seen.add(key)
        if product_id not in products:
            unmatched.add(product_id)
            continue
        if row.get('D') or row.get('F'):
            products[product_id]['variants'].append({
                'id': variant_id, 'name': row.get('D', ''), 'sku': row.get('F', ''),
            })
    return list(products.values()), unmatched


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('basic')
    parser.add_argument('sales')
    parser.add_argument('--output', type=Path, default=Path('data/products.json'))
    args = parser.parse_args()
    products, unmatched = import_catalog(args.basic, args.sales)
    args.output.write_text(json.dumps(products, ensure_ascii=False, indent=2) + '\n')
    print(f'{len(products)} products, {sum(len(p["variants"]) for p in products)} named/SKU variants.')
    if unmatched:
        print(f'{len(unmatched)} sales-only products skipped: {", ".join(sorted(unmatched))}')
