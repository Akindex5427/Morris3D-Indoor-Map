import { describe, expect, it } from 'vitest';
import { classifyVerification, unknownClassification, validateClassification } from './classificationSchema.js';
import { translateOwnerClassification } from './ownerClassificationRules.js';

describe('independent analytical classification dimensions', () => {
  it('requires every dimension and rejects unsupported values and conflated fields', () => {
    expect(validateClassification(unknownClassification()).valid).toBe(true);
    expect(validateClassification(null).valid).toBe(false);
    expect(validateClassification({ access: 'public' }).valid).toBe(false);
    expect(validateClassification({ ...unknownClassification(), access: 'walkable' }).valid).toBe(false);
    expect(validateClassification({ ...unknownClassification(), net_walkable: 0 }).valid).toBe(false);
  });
  it('does not infer obstruction from restriction, or walkability/accessibility from public access', () => {
    const office = translateOwnerClassification('restricted_staff_workspace').classification;
    expect(office).toMatchObject({ access: 'staff_restricted', physical: 'unknown', accessibility: 'unknown' });
    const room = translateOwnerClassification('public_group_study_rooms').classification;
    expect(room).toMatchObject({ access: 'public', physical: 'unknown', accessibility: 'unknown' });
  });
  it('preserves mixed collection space without claiming shelf/aisle areas', () => {
    const collection = translateOwnerClassification('public_collection_shelving_with_walkable_aisles').classification;
    expect(collection).toMatchObject({ functional: 'collections', physical: 'mixed_walkable_obstruction', accessibility: 'unknown' });
    expect(collection).not.toHaveProperty('area');
  });
  it('does not make stair components wheelchair-accessible or turn an owner footprint label into geometry validation', () => {
    expect(translateOwnerClassification('public_stair_circulation_normal_and_emergency').classification).toMatchObject({ physical: 'staircase_component', accessibility: 'unknown' });
    expect(translateOwnerClassification('complete_fifth_floor_footprint').classification.area_role).toBe('complete_footprint');
    expect(translateOwnerClassification('open_common_floor_area').classification.area_role).toBe('open_common_floor');
  });
  it('distinguishes emergency-only use and independently confirmed accessibility', () => {
    expect(translateOwnerClassification('emergency_only_exit').classification).toMatchObject({ access: 'emergency_only', accessibility: 'unknown' });
    expect(translateOwnerClassification('routine_public_and_emergency_exit').classification.access).toBe('public');
    expect(translateOwnerClassification('public_wheelchair_accessible_restrooms').classification.accessibility).toBe('confirmed_wheelchair_accessible');
    expect(translateOwnerClassification('step_free_entrance').classification.accessibility).toBe('unknown');
  });
  it('keeps historical, partial, unknown, invalid and computational evidence distinct', () => {
    const cases = [
      ['historical_interpretation_documented_not_reconfirmed', 'historical_interpretation'],
      ['owner_confirmed_history_current_geometry_pending', 'historical_interpretation'],
      ['owner_confirmed_partial', 'provisional'], ['owner_confirmed', 'owner_confirmed'],
      ['owner_reconfirmed_2026-11-06', 'owner_confirmed'], ['a_future_status', 'unresolved'],
      ['invalid', 'invalid'], ['conflicting', 'conflicting'], ['source_derived', 'source_derived'], ['computational', 'computational'],
    ];
    for (const [input, output] of cases) expect(classifyVerification(input).verification_status).toBe(output);
    expect(translateOwnerClassification('some_future_public_room').mapped).toBe(false);
    expect(translateOwnerClassification('some_future_public_room').classification).toEqual(unknownClassification());
  });
});
