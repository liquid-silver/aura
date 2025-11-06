ymaps3.ready.then(async () => {
    const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } = ymaps3;
    const map = new YMap(
        document.getElementById('map'),
        {
            location: {
                center: [30.3141, 59.9386],
                zoom: 13
            }
        }
    );
    map.addChild(new YMapDefaultSchemeLayer());
    map.addChild(new YMapDefaultFeaturesLayer());
    const markers = [
        { coords: [30.351900, 59.926490], 
            title: "Улица Марата, 31", 
            address: "м. Владимирская" },
        { coords: [30.328642, 59.910956], 
            title: "Набережная Обводного канала, 74", 
            address: "м. Фрунзенская" },
        { coords: [30.323962, 59.930548], 
            title: "Банковский переулок, 3", 
            address: "м. Сенная площадь" },
        { coords: [30.334688, 59.910289], 
            title: "Улица Рыбинская, 13", 
            address: "м. Обводный канал" }
    ];
    markers.forEach(marker => {
        const markerElement = document.createElement('div');
        markerElement.innerHTML = `
            <div class="marker-container">
                <div class="marker-pin">
                    <div class="marker-pin-main"></div>
                    <div class="marker-pin-dot"></div>
                </div>
                <div class="marker-balloon">
                    <div class="marker-address">${marker.title}</div>
                    <div class="marker-metro">${marker.address}</div>
                </div>
            </div>`;
        map.addChild(new YMapMarker({ coordinates: marker.coords }, markerElement));
    });
});



