ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3844").setExtent([593434.644740, 679428.253162, 600009.032989, 683887.065463]);
var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LimitaUATIpotesti_1 = new ol.format.GeoJSON();
var features_LimitaUATIpotesti_1 = format_LimitaUATIpotesti_1.readFeatures(json_LimitaUATIpotesti_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LimitaUATIpotesti_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitaUATIpotesti_1.addFeatures(features_LimitaUATIpotesti_1);
var lyr_LimitaUATIpotesti_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitaUATIpotesti_1, 
                style: style_LimitaUATIpotesti_1,
                popuplayertitle: 'Limita UAT Ipotesti',
                interactive: true,
                title: '<img src="styles/legend/LimitaUATIpotesti_1.png" /> Limita UAT Ipotesti'
            });
var format_AdreseIpotesti_2 = new ol.format.GeoJSON();
var features_AdreseIpotesti_2 = format_AdreseIpotesti_2.readFeatures(json_AdreseIpotesti_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_AdreseIpotesti_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdreseIpotesti_2.addFeatures(features_AdreseIpotesti_2);
var lyr_AdreseIpotesti_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdreseIpotesti_2, 
                style: style_AdreseIpotesti_2,
                popuplayertitle: 'Adrese Ipotesti',
                interactive: true,
    title: 'Adrese Ipotesti<br />\
    <img src="styles/legend/AdreseIpotesti_2_0.png" /> Ipotesti<br />\
    <img src="styles/legend/AdreseIpotesti_2_1.png" /> Lisaura<br />\
    <img src="styles/legend/AdreseIpotesti_2_2.png" /> Tisauti<br />' });
var format_LocatieLidlIpotesti_3 = new ol.format.GeoJSON();
var features_LocatieLidlIpotesti_3 = format_LocatieLidlIpotesti_3.readFeatures(json_LocatieLidlIpotesti_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LocatieLidlIpotesti_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LocatieLidlIpotesti_3.addFeatures(features_LocatieLidlIpotesti_3);
var lyr_LocatieLidlIpotesti_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LocatieLidlIpotesti_3, 
                style: style_LocatieLidlIpotesti_3,
                popuplayertitle: 'Locatie Lidl Ipotesti',
                interactive: true,
                title: '<img src="styles/legend/LocatieLidlIpotesti_3.png" /> Locatie Lidl Ipotesti'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_LimitaUATIpotesti_1.setVisible(true);lyr_AdreseIpotesti_2.setVisible(true);lyr_LocatieLidlIpotesti_3.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_LimitaUATIpotesti_1,lyr_AdreseIpotesti_2,lyr_LocatieLidlIpotesti_3];
lyr_LimitaUATIpotesti_1.set('fieldAliases', {'Judet': 'Judet', 'UAT': 'UAT', });
lyr_AdreseIpotesti_2.set('fieldAliases', {'ID': 'ID', 'Judet': 'Judet', 'UAT': 'UAT', 'Localitate': 'Localitate', 'Siruta': 'Siruta', 'Tip_Strada': 'Tip_Strada', 'Strada': 'Strada', 'Numar': 'Numar', 'Gospodarii': 'Gospodarii', 'Cod_Postal': 'Cod_Postal', });
lyr_LocatieLidlIpotesti_3.set('fieldAliases', {'Sector_Judet': 'Sector_Judet', 'Localitate': 'Localitate', 'Lidl': 'Lidl', 'Tip_Strada': 'Tip_Strada', 'Strada': 'Strada', 'Nr': 'Nr', 'Obs': 'Obs', 'Latitudine': 'Latitudine', 'Longitudine': 'Longitudine', 'Locatie': 'Locatie', });
lyr_LimitaUATIpotesti_1.set('fieldImages', {'Judet': 'TextEdit', 'UAT': 'TextEdit', });
lyr_AdreseIpotesti_2.set('fieldImages', {'ID': 'TextEdit', 'Judet': 'TextEdit', 'UAT': 'TextEdit', 'Localitate': 'TextEdit', 'Siruta': 'TextEdit', 'Tip_Strada': 'TextEdit', 'Strada': 'TextEdit', 'Numar': 'TextEdit', 'Gospodarii': 'TextEdit', 'Cod_Postal': 'TextEdit', });
lyr_LocatieLidlIpotesti_3.set('fieldImages', {'Sector_Judet': 'TextEdit', 'Localitate': 'TextEdit', 'Lidl': 'TextEdit', 'Tip_Strada': 'TextEdit', 'Strada': 'TextEdit', 'Nr': 'TextEdit', 'Obs': 'TextEdit', 'Latitudine': 'TextEdit', 'Longitudine': 'TextEdit', 'Locatie': 'TextEdit', });
lyr_LimitaUATIpotesti_1.set('fieldLabels', {'Judet': 'no label', 'UAT': 'no label', });
lyr_AdreseIpotesti_2.set('fieldLabels', {'ID': 'no label', 'Judet': 'no label', 'UAT': 'no label', 'Localitate': 'no label', 'Siruta': 'no label', 'Tip_Strada': 'no label', 'Strada': 'no label', 'Numar': 'header label - visible with data', 'Gospodarii': 'no label', 'Cod_Postal': 'no label', });
lyr_LocatieLidlIpotesti_3.set('fieldLabels', {'Sector_Judet': 'no label', 'Localitate': 'no label', 'Lidl': 'no label', 'Tip_Strada': 'no label', 'Strada': 'no label', 'Nr': 'no label', 'Obs': 'no label', 'Latitudine': 'no label', 'Longitudine': 'no label', 'Locatie': 'no label', });
lyr_LocatieLidlIpotesti_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});