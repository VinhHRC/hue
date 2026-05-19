var wms_layers = [];


        var lyr_Satellitehybrid_0 = new ol.layer.Tile({
            'title': 'Satellite hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrain_1 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=p&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_Flood18102020_2 = new ol.format.GeoJSON();
var features_Flood18102020_2 = format_Flood18102020_2.readFeatures(json_Flood18102020_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood18102020_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood18102020_2.addFeatures(features_Flood18102020_2);
var lyr_Flood18102020_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood18102020_2, 
                style: style_Flood18102020_2,
                popuplayertitle: 'Flood 18102020',
                interactive: true,
                title: '<img src="styles/legend/Flood18102020_2.png" /> Flood 18102020'
            });
var format_Flood15112023_3 = new ol.format.GeoJSON();
var features_Flood15112023_3 = format_Flood15112023_3.readFeatures(json_Flood15112023_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood15112023_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood15112023_3.addFeatures(features_Flood15112023_3);
var lyr_Flood15112023_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood15112023_3, 
                style: style_Flood15112023_3,
                popuplayertitle: 'Flood 15112023',
                interactive: true,
                title: '<img src="styles/legend/Flood15112023_3.png" /> Flood 15112023'
            });
var format_Flood28102024_4 = new ol.format.GeoJSON();
var features_Flood28102024_4 = format_Flood28102024_4.readFeatures(json_Flood28102024_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood28102024_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood28102024_4.addFeatures(features_Flood28102024_4);
var lyr_Flood28102024_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood28102024_4, 
                style: style_Flood28102024_4,
                popuplayertitle: 'Flood 28102024',
                interactive: true,
                title: '<img src="styles/legend/Flood28102024_4.png" /> Flood 28102024'
            });
var format_Flood04112025_5 = new ol.format.GeoJSON();
var features_Flood04112025_5 = format_Flood04112025_5.readFeatures(json_Flood04112025_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood04112025_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood04112025_5.addFeatures(features_Flood04112025_5);
var lyr_Flood04112025_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flood04112025_5, 
                style: style_Flood04112025_5,
                popuplayertitle: 'Flood 04112025',
                interactive: true,
                title: '<img src="styles/legend/Flood04112025_5.png" /> Flood 04112025'
            });
var format_Reservoirs_6 = new ol.format.GeoJSON();
var features_Reservoirs_6 = format_Reservoirs_6.readFeatures(json_Reservoirs_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Reservoirs_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Reservoirs_6.addFeatures(features_Reservoirs_6);
var lyr_Reservoirs_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Reservoirs_6, 
                style: style_Reservoirs_6,
                popuplayertitle: 'Reservoirs',
                interactive: true,
                title: '<img src="styles/legend/Reservoirs_6.png" /> Reservoirs'
            });
var format_Sng_7 = new ol.format.GeoJSON();
var features_Sng_7 = format_Sng_7.readFeatures(json_Sng_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sng_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sng_7.addFeatures(features_Sng_7);
var lyr_Sng_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sng_7, 
                style: style_Sng_7,
                popuplayertitle: 'Sông',
                interactive: true,
                title: '<img src="styles/legend/Sng_7.png" /> Sông'
            });
var format_Dam_8 = new ol.format.GeoJSON();
var features_Dam_8 = format_Dam_8.readFeatures(json_Dam_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dam_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dam_8.addFeatures(features_Dam_8);
var lyr_Dam_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dam_8, 
                style: style_Dam_8,
                popuplayertitle: 'Dam',
                interactive: true,
                title: '<img src="styles/legend/Dam_8.png" /> Dam'
            });
var format_Culvert_9 = new ol.format.GeoJSON();
var features_Culvert_9 = format_Culvert_9.readFeatures(json_Culvert_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Culvert_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Culvert_9.addFeatures(features_Culvert_9);
var lyr_Culvert_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Culvert_9, 
                style: style_Culvert_9,
                popuplayertitle: 'Culvert',
                interactive: true,
                title: '<img src="styles/legend/Culvert_9.png" /> Culvert'
            });

lyr_Satellitehybrid_0.setVisible(true);lyr_GoogleTerrain_1.setVisible(true);lyr_Flood18102020_2.setVisible(true);lyr_Flood15112023_3.setVisible(true);lyr_Flood28102024_4.setVisible(true);lyr_Flood04112025_5.setVisible(true);lyr_Reservoirs_6.setVisible(true);lyr_Sng_7.setVisible(true);lyr_Dam_8.setVisible(true);lyr_Culvert_9.setVisible(true);
var layersList = [lyr_Satellitehybrid_0,lyr_GoogleTerrain_1,lyr_Flood18102020_2,lyr_Flood15112023_3,lyr_Flood28102024_4,lyr_Flood04112025_5,lyr_Reservoirs_6,lyr_Sng_7,lyr_Dam_8,lyr_Culvert_9];
lyr_Flood18102020_2.set('fieldAliases', {'label': 'label', });
lyr_Flood15112023_3.set('fieldAliases', {'label': 'label', });
lyr_Flood28102024_4.set('fieldAliases', {'label': 'label', });
lyr_Flood04112025_5.set('fieldAliases', {'label': 'label', });
lyr_Reservoirs_6.set('fieldAliases', {'label': 'label', });
lyr_Sng_7.set('fieldAliases', {'Id': 'Id', 'diaDanh': 'diaDanh', });
lyr_Dam_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Culvert_9.set('fieldAliases', {'Name': 'Name', });
lyr_Flood18102020_2.set('fieldImages', {'label': 'TextEdit', });
lyr_Flood15112023_3.set('fieldImages', {'label': 'TextEdit', });
lyr_Flood28102024_4.set('fieldImages', {'label': 'TextEdit', });
lyr_Flood04112025_5.set('fieldImages', {'label': 'TextEdit', });
lyr_Reservoirs_6.set('fieldImages', {'label': 'Range', });
lyr_Sng_7.set('fieldImages', {'Id': 'TextEdit', 'diaDanh': 'TextEdit', });
lyr_Dam_8.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_Culvert_9.set('fieldImages', {'Name': 'TextEdit', });
lyr_Flood18102020_2.set('fieldLabels', {'label': 'no label', });
lyr_Flood15112023_3.set('fieldLabels', {'label': 'no label', });
lyr_Flood28102024_4.set('fieldLabels', {'label': 'no label', });
lyr_Flood04112025_5.set('fieldLabels', {'label': 'no label', });
lyr_Reservoirs_6.set('fieldLabels', {'label': 'no label', });
lyr_Sng_7.set('fieldLabels', {'Id': 'no label', 'diaDanh': 'no label', });
lyr_Dam_8.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Culvert_9.set('fieldLabels', {'Name': 'no label', });
lyr_Culvert_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});