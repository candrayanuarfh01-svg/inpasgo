var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIStandard_1 = new ol.layer.Tile({
            'title': 'ESRI Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleMaps_2 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_JaringanJalanKotaBogor_3 = new ol.format.GeoJSON();
var features_JaringanJalanKotaBogor_3 = format_JaringanJalanKotaBogor_3.readFeatures(json_JaringanJalanKotaBogor_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalanKotaBogor_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalanKotaBogor_3.addFeatures(features_JaringanJalanKotaBogor_3);
var lyr_JaringanJalanKotaBogor_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalanKotaBogor_3, 
                style: style_JaringanJalanKotaBogor_3,
                popuplayertitle: 'Jaringan Jalan Kota Bogor',
                interactive: true,
                title: '<img src="styles/legend/JaringanJalanKotaBogor_3.png" /> Jaringan Jalan Kota Bogor'
            });
var format_BatasKecamatan_4 = new ol.format.GeoJSON();
var features_BatasKecamatan_4 = format_BatasKecamatan_4.readFeatures(json_BatasKecamatan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_4.addFeatures(features_BatasKecamatan_4);
var lyr_BatasKecamatan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_4, 
                style: style_BatasKecamatan_4,
                popuplayertitle: 'Batas Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/BatasKecamatan_4.png" /> Batas Kecamatan'
            });
var format_InformasiPasar_5 = new ol.format.GeoJSON();
var features_InformasiPasar_5 = format_InformasiPasar_5.readFeatures(json_InformasiPasar_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformasiPasar_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformasiPasar_5.addFeatures(features_InformasiPasar_5);
var lyr_InformasiPasar_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformasiPasar_5, 
                style: style_InformasiPasar_5,
                popuplayertitle: 'Informasi Pasar',
                interactive: true,
                title: '<img src="styles/legend/InformasiPasar_5.png" /> Informasi Pasar'
            });

lyr_ESRITopo_0.setVisible(true);lyr_ESRIStandard_1.setVisible(true);lyr_GoogleMaps_2.setVisible(true);lyr_JaringanJalanKotaBogor_3.setVisible(true);lyr_BatasKecamatan_4.setVisible(true);lyr_InformasiPasar_5.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_ESRIStandard_1,lyr_GoogleMaps_2,lyr_JaringanJalanKotaBogor_3,lyr_BatasKecamatan_4,lyr_InformasiPasar_5];
lyr_JaringanJalanKotaBogor_3.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_BatasKecamatan_4.set('fieldAliases', {'GID_0': 'GID_0', 'NAME_0': 'NAME_0', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'NL_NAME_2': 'NL_NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', });
lyr_InformasiPasar_5.set('fieldAliases', {'nama_pasar': 'nama_pasar', 'kecamatan': 'kecamatan', 'alamat_pas': 'alamat_pas', 'jenis_pasa': 'jenis_pasa', 'pengelola': 'pengelola', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_JaringanJalanKotaBogor_3.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_BatasKecamatan_4.set('fieldImages', {'GID_0': 'TextEdit', 'NAME_0': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', });
lyr_InformasiPasar_5.set('fieldImages', {'nama_pasar': 'TextEdit', 'kecamatan': 'TextEdit', 'alamat_pas': 'TextEdit', 'jenis_pasa': 'TextEdit', 'pengelola': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_JaringanJalanKotaBogor_3.set('fieldLabels', {'NAMRJL': 'hidden field', 'KONRJL': 'hidden field', 'MATRJL': 'hidden field', 'FGSRJL': 'hidden field', 'UTKRJL': 'hidden field', 'TOLRJL': 'hidden field', 'WLYRJL': 'hidden field', 'AUTRJL': 'hidden field', 'KLSRJL': 'hidden field', 'SPCRJL': 'hidden field', 'JPARJL': 'hidden field', 'ARHRJL': 'hidden field', 'STARJL': 'hidden field', 'KLLRJL': 'hidden field', 'MEDRJL': 'hidden field', 'LOCRJL': 'hidden field', 'JARRJL': 'hidden field', 'FCODE': 'hidden field', 'REMARK': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'SHAPE_Leng': 'hidden field', });
lyr_BatasKecamatan_4.set('fieldLabels', {'GID_0': 'hidden field', 'NAME_0': 'hidden field', 'GID_1': 'hidden field', 'NAME_1': 'hidden field', 'NL_NAME_1': 'hidden field', 'GID_2': 'hidden field', 'NAME_2': 'hidden field', 'NL_NAME_2': 'hidden field', 'GID_3': 'hidden field', 'NAME_3': 'hidden field', 'VARNAME_3': 'hidden field', 'NL_NAME_3': 'hidden field', 'TYPE_3': 'hidden field', 'ENGTYPE_3': 'hidden field', 'CC_3': 'hidden field', 'HASC_3': 'hidden field', });
lyr_InformasiPasar_5.set('fieldLabels', {'nama_pasar': 'inline label - visible with data', 'kecamatan': 'inline label - visible with data', 'alamat_pas': 'inline label - visible with data', 'jenis_pasa': 'inline label - visible with data', 'pengelola': 'inline label - visible with data', 'latitude': 'hidden field', 'longitude': 'hidden field', });
lyr_InformasiPasar_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});