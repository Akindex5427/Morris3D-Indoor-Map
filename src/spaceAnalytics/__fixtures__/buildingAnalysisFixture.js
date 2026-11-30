// Independent arithmetic fixture, not calculated by the implementation under test.
// F0 category rectangles: [0,0]-[2,2] (4) and [1,1]-[4,2] (3): overlap 1,
// semantic union 6, exclusive buckets 3 and 2. Mapped footprint: 5 x 2 = 10.
// F1 rectangles: [0,0]-[5,1] (5) and [4,0]-[6,2] (4): overlap 1,
// semantic union 8, exclusive buckets 4 and 3. Mapped footprint: 10 x 2 = 20.
// Levels intentionally share XY: aggregate horizontal floor-level coverage is 30.
export function buildingFixture() {
  const method = { version:'fixture-horizontal/v1', units:'m2', quantity:'2D horizontal projected grid area', measurement_crs:'EPSG:32616' };
  const manifest = { calculation_version:'fixture-calculation/v1', methodology:method,
    sources:[0,1].map(floor=>({ floor,source_dataset:`/fixture-f${floor}.geojson`,source_sha256:String(floor+1).repeat(64), owner_source_status:'unverified' })) };
  const floorResults = manifest.sources.map(source=>{
    const floor=source.floor, ids=['footprint','study',floor===0?'unknown':'mixed'].map(id=>`${floor}:${id}`);
    const common = {floor,units:'m2',status:'VERIFIED',calculation_status:'VERIFIED',owner_authoritative:false,
      source_version:source.source_sha256,methodology:method.version,reproducible_version:manifest.calculation_version,warnings:[],reasons:[]};
    const collection = key => ({...common,metric_id:key,status:'PROVISIONAL',value:null,non_additive:true,
      union_area_m2:floor===0?6:8,excluded_footprint_ids:[ids[0]],excluded_invalid_ids:[],
      exclusive_allocation:{ambiguous_shared_area_m2:1,allocated_total_m2:floor===0?6:8,precedence_applied:false},
      categories:[{category:key==='C'?'study':'public',value:floor===0?4:5,exclusive_area_m2:floor===0?3:4},
        {category:floor===0?'unknown':'mixed',value:floor===0?3:4,exclusive_area_m2:floor===0?2:3}]
        .map((row,index)=>({...common,...row,metric_id:`${key}:${row.category}`,status:'PROVISIONAL',area_m2:row.value,feature_ids:[ids[index+1]],assertion_ids:[`fixture:F${floor}:${key}:${index}`]}))});
    return {floor,method:{...method},provenance:{...source,calculation_version:manifest.calculation_version,method_version:method.version},
      features:ids.map(feature_id=>({feature_id})),limitations:['Synthetic arithmetic fixture; not real building evidence.'],
      quality:{source_feature_count:3,geometry_valid_count:3,geometry_invalid_count:0,verified_classification_features:0,
        unresolved_stage1_records:2,unknown_by_dimension:{functional:floor===0?1:0,access:floor===0?1:0}},
      metrics:{B:{...common,metric_id:'B',value:floor===0?10:20,feature_ids:ids,excluded_feature_ids:[]},C:collection('C'),D:collection('D'),
        ...Object.fromEntries(['A','E','F','F0_model'].map(key=>[key,{...common,metric_id:key,value:null,status:'UNAVAILABLE',calculation_status:'UNAVAILABLE',reasons:['Required evidence absent.']}]))}};
  });
  return {floorResults,manifest,checks:manifest.sources.map(source=>({floor:source.floor,state:'ready',geometryVerified:true,
    sourceDataset:source.source_dataset,sourceSha256:source.source_sha256,calculationVersion:manifest.calculation_version})),
    artifactSha256:'a'.repeat(64),requiredFloors:[0,1]};
}
