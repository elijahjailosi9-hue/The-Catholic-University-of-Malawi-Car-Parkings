ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([3915021.467417, -1785116.888253, 3916522.448982, -1784278.658934]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_IMG20260505WA0066_modified_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'IMG-20260505-WA0066_modified<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/IMG20260505WA0066_modified_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [3915107.952190, -1785096.930412, 3916435.964209, -1784298.616775]
        })
    });
var format_MainRoad_2 = new ol.format.GeoJSON();
var features_MainRoad_2 = format_MainRoad_2.readFeatures(json_MainRoad_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MainRoad_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MainRoad_2.addFeatures(features_MainRoad_2);
var lyr_MainRoad_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MainRoad_2, 
                style: style_MainRoad_2,
                popuplayertitle: 'Main Road',
                interactive: true,
                title: '<img src="styles/legend/MainRoad_2.png" /> Main Road'
            });
var format_MinorRoads_3 = new ol.format.GeoJSON();
var features_MinorRoads_3 = format_MinorRoads_3.readFeatures(json_MinorRoads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MinorRoads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MinorRoads_3.addFeatures(features_MinorRoads_3);
var lyr_MinorRoads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MinorRoads_3, 
                style: style_MinorRoads_3,
                popuplayertitle: 'Minor Roads',
                interactive: true,
                title: '<img src="styles/legend/MinorRoads_3.png" /> Minor Roads'
            });
var format_P_4 = new ol.format.GeoJSON();
var features_P_4 = format_P_4.readFeatures(json_P_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_P_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_P_4.addFeatures(features_P_4);
var lyr_P_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_P_4, 
                style: style_P_4,
                popuplayertitle: 'P',
                interactive: true,
                title: '<img src="styles/legend/P_4.png" /> P'
            });

lyr_OSMStandard_0.setVisible(true);lyr_IMG20260505WA0066_modified_1.setVisible(true);lyr_MainRoad_2.setVisible(true);lyr_MinorRoads_3.setVisible(true);lyr_P_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_IMG20260505WA0066_modified_1,lyr_MainRoad_2,lyr_MinorRoads_3,lyr_P_4];
lyr_MainRoad_2.set('fieldAliases', {'id': 'id', });
lyr_MinorRoads_3.set('fieldAliases', {'id': 'id', });
lyr_P_4.set('fieldAliases', {'id': 'id', });
lyr_MainRoad_2.set('fieldImages', {'id': 'TextEdit', });
lyr_MinorRoads_3.set('fieldImages', {'id': 'TextEdit', });
lyr_P_4.set('fieldImages', {'id': '', });
lyr_MainRoad_2.set('fieldLabels', {'id': 'no label', });
lyr_MinorRoads_3.set('fieldLabels', {'id': 'no label', });
lyr_P_4.set('fieldLabels', {'id': 'no label', });
lyr_P_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});