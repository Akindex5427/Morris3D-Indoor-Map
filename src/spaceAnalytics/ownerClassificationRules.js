import { unknownClassification } from './classificationSchema.js';

// Exact vocabulary crosswalk, not a keyword classifier. Unlisted owner terms remain
// in the assertion ledger and produce a review issue, never a guessed category.
const rules = new Map();
const add = (terms, values, scope = 'feature') => {
  for (const term of terms.split('|')) rules.set(term, { values, scope });
};
add('spatial_zone|walkable_study_zone', { functional: 'study', area_role: 'room_or_functional_zone' });
add('public_access_browsing_room_zones', { functional: 'study', access: 'public', area_role: 'room_or_functional_zone' });
add('public_family_study_room|public_group_study_rooms', { functional: 'study', access: 'public', area_role: 'room_or_functional_zone' });
add('public_access_for_eligible_library_visitors', { access: 'public' });
add('classroom_room|classroom_with_tables_chairs_and_access', { functional: 'classroom', area_role: 'room_or_functional_zone', physical: 'mixed_walkable_obstruction' });
add('scheduled_authorized_educational_classroom|restricted_access_classroom', { functional: 'classroom', access: 'scheduled_authorized', area_role: 'room_or_functional_zone' });
add('scheduled_or_authorized_academic_use|scheduled_or_authorized_testing_access|scheduled_or_authorized_access_room|scheduled_or_authorized_conference_room|authorized_use_music_studio|key_controlled_lactation_room', { access: 'scheduled_authorized', area_role: 'room_or_functional_zone' });
add('computer_lab_room', { functional: 'laboratory', area_role: 'room_or_functional_zone', physical: 'mixed_walkable_obstruction' });
add('restricted_access_computer_lab', { functional: 'laboratory', access: 'scheduled_authorized', area_role: 'room_or_functional_zone' });
add('restricted_staff_workspace|restricted_faculty_staff_offices|restricted_administrative_offices|restricted_staff_and_office_workspace|staff_only_space|staff_only_workspace|restricted_access_former_saluki_tech_office', { functional: 'office', access: 'staff_restricted', area_role: 'room_or_functional_zone' });
add('restricted_authorized_private_rooms', { access: 'scheduled_authorized', area_role: 'room_or_functional_zone' });
add('room_access_unknown|collective_entire_former_office_area', { area_role: 'room_or_functional_zone' });
add('former_saluki_tech_office', { functional: 'office' });
add('former_office_furnishings_equipment_remain', { physical: 'mixed_walkable_obstruction' });
add('restricted_food_service_workspace', { functional: 'food_service', access: 'staff_restricted', area_role: 'room_or_functional_zone' });
add('restricted_staff_service_workspace', { functional: 'service', access: 'staff_restricted', area_role: 'room_or_functional_zone' });
add('public_student_service|public_to_eligible_students_or_library_visitors_appointments_where_applicable', { functional: 'service', access: 'public', area_role: 'room_or_functional_zone' });
add('service_zone', { functional: 'service', area_role: 'room_or_functional_zone' });
add('public_reading_room', { functional: 'study', access: 'public', area_role: 'room_or_functional_zone' });
add('public_accessible_geospatial_resources|publicly_accessible_research_and_writing_rooms', { functional: 'research', access: 'public', area_role: 'room_or_functional_zone' });
add('public_access_during_library_operating_hours', { access: 'public' });
add('publicly_accessible_library_collections', { functional: 'collections', access: 'public', area_role: 'room_or_functional_zone' });
add('book_shelving_with_inter_row_pedestrian_aisles', { functional: 'collections', physical: 'mixed_walkable_obstruction', area_role: 'room_or_functional_zone' });
add('public_accessible_shelving_aisles|public_collection_shelving_with_walkable_aisles|public_browsing_shelving_with_walkable_aisles', { functional: 'collections', access: 'public', physical: 'mixed_walkable_obstruction', area_role: 'room_or_functional_zone' });
add('staff_restricted_stacks', { functional: 'collections', access: 'staff_restricted' });
add('restricted_mechanical_room', { functional: 'mechanical', access: 'staff_restricted', area_role: 'room_or_functional_zone' });
add('public_facing_help_desk_restricted_staff_side|public_facing_service_desks_with_restricted_staff_side|mixed_public_restricted_internal_access|mixed_access', { access: 'mixed' });
add('help_desks_adjacent_to_SIU_Press', { functional: 'service' });
add('public_facing_office_service_area|public_facing_service_and_office_area', { functional: 'service', area_role: 'room_or_functional_zone' });
add('single_combined_polygon_internal_access_boundaries_not_digitized|no_reliable_internal_boundary_reference_available', { access: 'mixed', area_role: 'room_or_functional_zone' });
add('public_reception_waiting|public_facing_offices|service_related_entry|staff_only_usable|mixed_circulation|internal_spaces_separately_digitized_owner_report|walk_in_public_reception_service_access|public_customer_service_area_wheelchair_accessible|customer_area_within_open_common_floor|fixed_audience_seating|permanently_elevated_stage|low_level_stage_access_description|direct_step_up_stage_access', {}, 'undigitized_subarea');
add('public_exhibition_and_circulation|public_exhibition_primary_use|exhibition_destination', { functional: 'exhibition', access: 'public', area_role: 'room_or_functional_zone' });
add('entire_auditorium_functional_space', { functional: 'auditorium', area_role: 'room_or_functional_zone', physical: 'mixed_walkable_obstruction' });
add('event_controlled_assembly_space', { functional: 'auditorium', access: 'scheduled_authorized', area_role: 'room_or_functional_zone' });
add('complete_restroom_spaces', { functional: 'restroom', area_role: 'room_or_functional_zone', physical: 'mixed_walkable_obstruction' });
add('public_restrooms', { functional: 'restroom', access: 'public', area_role: 'room_or_functional_zone' });
add('public_wheelchair_accessible_restroom|public_wheelchair_accessible_restrooms|owner_confirmed_wheelchair_accessible_public_restrooms', { functional: 'restroom', access: 'public', accessibility: 'confirmed_wheelchair_accessible', area_role: 'room_or_functional_zone' });
add('elevator|elevator_shaft_cabin_footprint', { functional: 'elevator', physical: 'elevator_component' });
add('public_wheelchair_accessible_elevator|public_wheelchair_accessible_elevator_F0_F7|public_wheelchair_accessible_elevators_F0_F7|public_wheelchair_accessible_elevator_all_floors', { functional: 'elevator', access: 'public', physical: 'elevator_component', accessibility: 'confirmed_wheelchair_accessible' });
add('vertical_circulation|physical_stair_flights_vertical_circulation|individual_stair_components|staircase_group_historical', { functional: 'staircase', physical: 'staircase_component' });
add('public_stair_circulation_normal_and_emergency|public_stair_circulation_routine_and_emergency|public_routine_pedestrian_and_emergency_stair_circulation|routine_public_vertical_circulation', { functional: 'staircase', access: 'public', physical: 'staircase_component' });
add('stair_access_circulation|upper_stair_landings_access_circulation', { functional: 'circulation' });
add('public_circulation_and_gathering_space', { functional: 'circulation', access: 'public', area_role: 'room_or_functional_zone' });
add('emergency_only_exit|emergency_only_circulation', { functional: 'circulation', access: 'emergency_only' });
add('emergency_egress|door_feature|exit_doorway_threshold_only', { functional: 'circulation' });
add('routine_public_and_emergency_exit|public_routine_bidirectional_entry_exit|public_entrance_and_emergency_exit|routine_public_circulation_and_emergency_exit_thresholds', { functional: 'circulation', access: 'public' });
add('routine_bidirectional_entry_and_exit', { functional: 'circulation' });
add('physical_structure|structural_component|vertically_distinct_structural_components|mixed_permanent_structural_obstructions|actual_structural_footprints_only|partial_height_structural_elements|partial_height_walls_and_supports', { functional: 'structure', physical: 'structural_component', area_role: 'structural_component' });
add('gross_floor_reference|owner_identified_complete_floor_footprint_combined|complete_fifth_floor_footprint', { area_role: 'complete_footprint' });
add('open_common_floor_area', { area_role: 'open_common_floor' });
add('wheelchair_navigable_interior|wheelchair_accessible_restricted_computer_lab|wheelchair_accessible_restricted_classroom|wheelchair_accessible_public_reading_room|wheelchair_accessible_public_facing_service_office_area|wheelchair_accessible_printer_service_zones|wheelchair_accessible_browsing_room_zones|owner_confirmed_step_free_wheelchair_accessible_emergency_exits', { accessibility: 'confirmed_wheelchair_accessible' });
add('staff_workspace_not_wheelchair_accessible', { accessibility: 'confirmed_not_wheelchair_accessible', access: 'staff_restricted' });
add('public_stair_network_connects_F0_through_F7|measured_structural_heights_available|reconstruct_boundary_from_existing_geojson|geojson_reconstruction_with_pdf_crosscheck|potential_interior_floor_space_pending_void_validation|continuous_interior_floor_except_normal_vertical_circulation_openings', {}, 'policy');
// These are retained qualitative observations, not whole-polygon classifications.
add('wall_mounted_displays|single_entrance_exit|step_free_entrance|no_visitor_seating', {}, 'observation');

export function translateOwnerClassification(term) {
  const rule = rules.get(term);
  return { classification: { ...unknownClassification(), ...rule?.values }, scope: rule?.scope || 'unresolved', mapped: Boolean(rule) };
}

// Only explicitly stated revisions are suppressed, and only in the named dimension.
// This preserves the earlier assertion as evidence rather than using "last wins".
export const EXPLICIT_REVISIONS = Object.freeze([
  { prior: 'F1-011', replacement: 'F1-058', dimension: 'access', evidence: 'F1-058 explicitly supersedes the emergency-only operational assumption.' },
]);
