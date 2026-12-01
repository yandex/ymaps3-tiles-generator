/* eslint-disable @typescript-eslint/no-unused-vars */

// loader for cartesian projection
ymaps3.import.loaders.unshift(async (pkg) => {
    if (!pkg.includes('@yandex/ymaps3-cartesian-projection')) return;

    await ymaps3.import.script(`https://unpkg.com/${pkg}/dist/index.js`);

    return window['@yandex/ymaps3-cartesian-projection'];
});

function getEntitiesProps(CartesianProjection, params) {
    const projection = new CartesianProjection(params.projection.bounds);

    return {
        map: {
            ...params.map,
            location: {center: [0, 0], zoom: params.map.zoomRange.max - 1},
            projection: projection
        },
        tileDataSource: {
            id: 'image',
            copyrights: ['© NASA', '© ESA', '© CSA', '© STScI'],
            raster: {
                type: 'tile',
                fetchTile: `tiles/${params.tiles.pathTemplate}`
            }
        },
        layer: {source: 'image', type: 'tile'}
    };
}
