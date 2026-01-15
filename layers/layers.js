var wms_layers = [];

var format_BNDA_simplifiedshp_0 = new ol.format.GeoJSON();
var features_BNDA_simplifiedshp_0 = format_BNDA_simplifiedshp_0.readFeatures(json_BNDA_simplifiedshp_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BNDA_simplifiedshp_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BNDA_simplifiedshp_0.addFeatures(features_BNDA_simplifiedshp_0);
var lyr_BNDA_simplifiedshp_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BNDA_simplifiedshp_0, 
                style: style_BNDA_simplifiedshp_0,
                popuplayertitle: 'BNDA_simplified.shp',
                interactive: false,
                title: '<img src="styles/legend/BNDA_simplifiedshp_0.png" /> BNDA_simplified.shp'
            });
var format_RotterdamSingaporeGDSC_1 = new ol.format.GeoJSON();
var features_RotterdamSingaporeGDSC_1 = format_RotterdamSingaporeGDSC_1.readFeatures(json_RotterdamSingaporeGDSC_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RotterdamSingaporeGDSC_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RotterdamSingaporeGDSC_1.addFeatures(features_RotterdamSingaporeGDSC_1);
var lyr_RotterdamSingaporeGDSC_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RotterdamSingaporeGDSC_1, 
                style: style_RotterdamSingaporeGDSC_1,
                popuplayertitle: 'Rotterdam-Singapore GDSC',
                interactive: true,
                title: '<img src="styles/legend/RotterdamSingaporeGDSC_1.png" /> Rotterdam-Singapore GDSC'
            });

lyr_BNDA_simplifiedshp_0.setVisible(true);lyr_RotterdamSingaporeGDSC_1.setVisible(true);
var layersList = [lyr_BNDA_simplifiedshp_0,lyr_RotterdamSingaporeGDSC_1];
lyr_BNDA_simplifiedshp_0.set('fieldAliases', {'objectid': 'objectid', 'iso3cd': 'iso3cd', 'm49_cd': 'm49_cd', 'nam_en': 'nam_en', 'lbl_en': 'lbl_en', 'georeg': 'georeg', 'geo_cd': 'geo_cd', 'sub_cd': 'sub_cd', 'int_cd': 'int_cd', 'subreg': 'subreg', 'intreg': 'intreg', 'iso2cd': 'iso2cd', 'lbl_fr': 'lbl_fr', 'name_fr': 'name_fr', 'globalid': 'globalid', 'stscod': 'stscod', 'admiso': 'admiso', 'globalid_1': 'globalid_1', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', });
lyr_RotterdamSingaporeGDSC_1.set('fieldAliases', {'id': 'id', 'NLRTM-SGSI': 'NLRTM-SGSI', 'Fuel': 'Fuel: Biomethane', });
lyr_BNDA_simplifiedshp_0.set('fieldImages', {'objectid': '', 'iso3cd': '', 'm49_cd': '', 'nam_en': '', 'lbl_en': '', 'georeg': '', 'geo_cd': '', 'sub_cd': '', 'int_cd': '', 'subreg': '', 'intreg': '', 'iso2cd': '', 'lbl_fr': '', 'name_fr': '', 'globalid': '', 'stscod': '', 'admiso': '', 'globalid_1': '', 'st_area_sh': '', 'st_length_': '', });
lyr_RotterdamSingaporeGDSC_1.set('fieldImages', {'id': 'TextEdit', 'NLRTM-SGSI': 'TextEdit', 'Fuel': 'TextEdit', });
lyr_BNDA_simplifiedshp_0.set('fieldLabels', {'objectid': 'no label', 'iso3cd': 'no label', 'm49_cd': 'no label', 'nam_en': 'no label', 'lbl_en': 'no label', 'georeg': 'no label', 'geo_cd': 'no label', 'sub_cd': 'no label', 'int_cd': 'no label', 'subreg': 'no label', 'intreg': 'no label', 'iso2cd': 'no label', 'lbl_fr': 'no label', 'name_fr': 'no label', 'globalid': 'no label', 'stscod': 'no label', 'admiso': 'no label', 'globalid_1': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', });
lyr_RotterdamSingaporeGDSC_1.set('fieldLabels', {'id': 'no label', 'NLRTM-SGSI': 'no label', 'Fuel': 'inline label - always visible', });
lyr_RotterdamSingaporeGDSC_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});