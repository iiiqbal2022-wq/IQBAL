var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_ampekkotoUTM_1 = new ol.format.GeoJSON();
var features_ampekkotoUTM_1 = format_ampekkotoUTM_1.readFeatures(json_ampekkotoUTM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ampekkotoUTM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ampekkotoUTM_1.addFeatures(features_ampekkotoUTM_1);
var lyr_ampekkotoUTM_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ampekkotoUTM_1, 
                style: style_ampekkotoUTM_1,
                popuplayertitle: 'ampek koto UTM',
                interactive: false,
                title: '<img src="styles/legend/ampekkotoUTM_1.png" /> ampek koto UTM'
            });
var format_TBEVEKTOR_2 = new ol.format.GeoJSON();
var features_TBEVEKTOR_2 = format_TBEVEKTOR_2.readFeatures(json_TBEVEKTOR_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TBEVEKTOR_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TBEVEKTOR_2.addFeatures(features_TBEVEKTOR_2);
var lyr_TBEVEKTOR_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TBEVEKTOR_2, 
                style: style_TBEVEKTOR_2,
                popuplayertitle: 'TBE VEKTOR',
                interactive: true,
    title: 'TBE VEKTOR<br />\
    <img src="styles/legend/TBEVEKTOR_2_0.png" /> sangat ringan<br />\
    <img src="styles/legend/TBEVEKTOR_2_1.png" /> ringan<br />\
    <img src="styles/legend/TBEVEKTOR_2_2.png" /> sedang<br />\
    <img src="styles/legend/TBEVEKTOR_2_3.png" /> berat<br />\
    <img src="styles/legend/TBEVEKTOR_2_4.png" /> sangat berat<br />' });

lyr_OpenTopoMap_0.setVisible(true);lyr_ampekkotoUTM_1.setVisible(true);lyr_TBEVEKTOR_2.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_ampekkotoUTM_1,lyr_TBEVEKTOR_2];
lyr_ampekkotoUTM_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'ampek koto', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_TBEVEKTOR_2.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_ampekkotoUTM_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_TBEVEKTOR_2.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', });
lyr_ampekkotoUTM_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_TBEVEKTOR_2.set('fieldLabels', {'fid': 'no label', 'DN': 'no label', });
lyr_TBEVEKTOR_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});