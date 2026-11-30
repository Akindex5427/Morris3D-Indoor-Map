// Independent dimensions for Floor Area & Space Analysis. No production activation.
export const CLASSIFICATION_SCHEMA_VERSION = 'morris-floor-area-classification/v1';
export const CLASSIFICATION_DIMENSIONS = Object.freeze({
  functional: ['study', 'classroom', 'laboratory', 'office', 'collections', 'circulation', 'restroom', 'elevator', 'staircase', 'structure', 'mechanical', 'service', 'food_service', 'exhibition', 'auditorium', 'research', 'wellbeing', 'other', 'unknown'],
  access: ['public', 'scheduled_authorized', 'staff_restricted', 'emergency_only', 'mixed', 'unknown'],
  physical: ['walkable', 'obstruction', 'mixed_walkable_obstruction', 'structural_component', 'staircase_component', 'elevator_component', 'unknown'],
  accessibility: ['confirmed_wheelchair_accessible', 'confirmed_not_wheelchair_accessible', 'unknown'],
  area_role: ['complete_footprint', 'open_common_floor', 'room_or_functional_zone', 'nested_component', 'physical_fixture', 'structural_component', 'unknown'],
});
export const EVIDENCE_KINDS = Object.freeze(['owner_decision', 'historical_owner_interpretation', 'source_label', 'computational_finding', 'provisional_classification', 'unresolved_decision', 'invalid_record']);
export const VERIFICATION_STATES = Object.freeze(['owner_confirmed', 'historical_interpretation', 'source_derived', 'computational', 'provisional', 'unresolved', 'invalid', 'conflicting']);
export const unknownClassification = () => Object.fromEntries(Object.keys(CLASSIFICATION_DIMENSIONS).map(key => [key, 'unknown']));

export function validateClassification(value) {
  const errors = [];
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { valid: false, errors: ['Classification must be an object'] };
  for (const [dimension, values] of Object.entries(CLASSIFICATION_DIMENSIONS)) {
    if (!values.includes(value[dimension])) errors.push(`Invalid or missing ${dimension}`);
  }
  for (const key of Object.keys(value)) if (!(key in CLASSIFICATION_DIMENSIONS)) errors.push(`Unknown dimension ${key}`);
  // No implications between dimensions: access never proves walkability or accessibility.
  return { valid: errors.length === 0, errors };
}

export function classifyVerification(status) {
  if (status === 'historical_interpretation_documented_not_reconfirmed' || status === 'historical_policy' || status === 'owner_confirmed_history_current_geometry_pending') {
    return { evidence_kind: 'historical_owner_interpretation', verification_status: 'historical_interpretation' };
  }
  if (['owner_confirmed', 'owner_confirmed_revised', 'owner_confirmed_access_unknown', 'owner_confirmed_pending_geometry_validation', 'owner_confirmed_function_access_pending'].includes(status) || /^owner_reconfirmed_\d{4}-\d{2}-\d{2}$/.test(status || '')) {
    return { evidence_kind: 'owner_decision', verification_status: 'owner_confirmed' };
  }
  if (['owner_confirmed_partial', 'owner_confirmed_source_availability_values_pending'].includes(status) || status === 'provisional') {
    return { evidence_kind: 'provisional_classification', verification_status: 'provisional' };
  }
  if (status === 'invalid' || status === 'conflicting') return { evidence_kind: 'invalid_record', verification_status: status };
  if (status === 'source_derived') return { evidence_kind: 'source_label', verification_status: status };
  if (status === 'computational') return { evidence_kind: 'computational_finding', verification_status: status };
  return { evidence_kind: 'unresolved_decision', verification_status: 'unresolved' };
}
