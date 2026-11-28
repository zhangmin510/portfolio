"""Build the small city locator from China Civ's Natural Earth and GeoNames extracts."""
import json
import math
from pathlib import Path

from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
WIDTH, HEIGHT = 260, 166
WEST, NORTH, SCALE = 106.8, 33.0, 14.0
X_SCALE = SCALE * math.cos(math.radians(27))
# Include the area exposed by the desktop and portrait containers' different aspect ratios.
WINDOW = box(WEST - 50 / X_SCALE, NORTH - (HEIGHT + 32) / SCALE,
             WEST + (WIDTH + 50) / X_SCALE, NORTH + 32 / SCALE)


def project(lon, lat):
    return [round((lon - WEST) * X_SCALE, 1), round((NORTH - lat) * SCALE, 1)]


def line_path(coords, close=False):
    points = [project(lon, lat) for lon, lat in coords]
    if close:
        points = points[:-1]
    return 'M' + 'L'.join(f'{x:g} {y:g}' for x, y in points) + ('Z' if close else '')


def svg_path(geometry):
    if geometry.is_empty:
        return ''
    if geometry.geom_type == 'Polygon':
        rings = [geometry.exterior, *geometry.interiors]
        return ''.join(line_path(r.coords, close=True) for r in rings)
    if geometry.geom_type == 'LineString':
        return line_path(geometry.coords)
    if hasattr(geometry, 'geoms'):
        return ''.join(svg_path(part) for part in geometry.geoms)
    return ''


def layer(lines, area=False):
    geometries = []
    for coords in lines:
        geometry = Polygon(coords) if area else LineString(coords)
        if not geometry.is_valid:
            geometry = geometry.buffer(0)
        if geometry.intersects(WINDOW):
            geometries.append(geometry.intersection(WINDOW))
    shape = unary_union(geometries).simplify(0.035, preserve_topology=True)
    return svg_path(shape)


def build():
    geography = json.loads((SITE / 'data/geography.json').read_text())
    places = json.loads((SITE / 'places.json').read_text())['cities']
    cities = {}
    for slug, geoname in [('shenzhen', 'gn-1795565'), ('guangzhou', 'gn-1809858'), ('suzhou', 'gn-1886760')]:
        place = next(p for p in places if p['id'] == geoname)
        cities[slug] = {'name': place['name'], 'point': project(place['lon'], place['lat'])}
    return {'land': layer(geography['land'], area=True), 'borders': layer(geography['provinces']),
            'rivers': layer(geography['rivers']), 'lakes': layer(geography['lakes'], area=True),
            'cities': cities}


if __name__ == '__main__':
    (HERE / 'locator-data.json').write_text(json.dumps(build(), separators=(',', ':'), ensure_ascii=False) + '\n')
