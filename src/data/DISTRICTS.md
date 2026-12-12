# Illustrated district geometry

[districts.json](districts.json) contains selected building outlines and road
centrelines derived from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
via [OpenFreeMap](https://openfreemap.org/) and the [OpenMapTiles](https://openmaptiles.org/)
schema. The derived database is available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
The atlas includes a downloadable copy at `data/districts.json` in each build.

Run `node scripts/prepare-districts.js` from the repository root to refresh
the extracts. This optional networked step caches tiles locally. Normal
builds use the committed extract and require no tile service at runtime.

Coordinates are rounded local metres from the configured centre. Building
rows start with a height in metres, followed by pairs of east and south
offsets. Road rows start with an estimated width. The renderer supplies
missing heights and illustrative street frontage in sparse areas, stylizes
materials and terrain, and leaves room around the
enlarged focal landmark. The illustrations are unsuitable for navigation.
