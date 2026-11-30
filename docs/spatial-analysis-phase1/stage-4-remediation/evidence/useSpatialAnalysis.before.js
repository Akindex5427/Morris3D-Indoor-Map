import { useEffect, useMemo, useRef, useState } from 'react';
import { DASHBOARD_CONTRACT, validateDashboardArtifact, bindDashboardFloor, resolveDashboardFeature } from '../spaceAnalytics/dashboardData';
import { analyticalOverlayFeatures } from '../spaceAnalytics/dashboardModes';
import { verifyBuildingSource } from '../spaceAnalytics/buildingSource';
import { aggregateBuildingAnalysis } from '../spaceAnalytics/buildingAnalysis';

let artifactPromise;
async function loadArtifact() {
  // Read the original artifact through Vite's local file server. Keeping it
  // out of the asset import graph avoids copying this audit file into dist.
  if (!import.meta.env.DEV) throw new Error('Spatial Analysis is available in local development only.');
  if (!artifactPromise) artifactPromise = fetch('/data/space-analytics/phase1/area-analysis.json', { cache: 'no-store' }).then(async response => {
    if (!response.ok) throw new Error('Unable to load the Stage 2 analytical artifact.');
    return validateDashboardArtifact(await response.arrayBuffer());
  }).catch(error => { artifactPromise = null; throw error; });
  return artifactPromise;
}

export function useSpatialAnalysis({ enabled, floor, catalogData, catalogError, retryCatalog, selectedFeature }) {
  const [state, setState] = useState({ status: 'idle' });
  const [selectionState, setSelectionState] = useState(null);
  const [retry, setRetry] = useState(0);
  const [mode, setMode] = useState('standard');
  const [buildingInputs, setBuildingInputs] = useState({ artifact: null, checks: [] });
  const pendingComparison = useRef(null);
  const comparison = buildingInputs.checks;
  const building = useMemo(() => buildingInputs.artifact ? aggregateBuildingAnalysis({
    floorResults: buildingInputs.artifact.floors, manifest: buildingInputs.artifact.manifest,
    checks: buildingInputs.checks, artifactSha256: DASHBOARD_CONTRACT.artifactSha256,
  }) : null, [buildingInputs]);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const controller = new AbortController();
    setBuildingInputs({ artifact: null, checks: Array.from({ length: 8 }, (_, floor) => ({ floor, state: 'loading' })) });
    loadArtifact().then(artifact => {
      if (cancelled) return;
      setBuildingInputs({ artifact, checks: artifact.floors.map(result => ({ floor: result.floor, state: 'loading' })) });
      return Promise.all(artifact.floors.map(async result => {
      let row;
      try {
        const response = await fetch(result.provenance.source_dataset, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error(`Unable to verify F${result.floor} source.`);
        row = await verifyBuildingSource(result, await response.arrayBuffer());
      } catch (error) { row = { floor: result.floor, state: 'error', message: error.message }; }
      if (!cancelled) setBuildingInputs(current => ({ ...current, checks: current.checks.map(item => item.floor === result.floor ? row : item) }));
      }));
    }).catch(error => {
      if (!cancelled) setBuildingInputs({ artifact: null, checks: Array.from({ length: 8 }, (_, floor) => ({ floor, state: 'error', message: error.message })) });
    });
    return () => { cancelled = true; controller.abort(); };
  }, [enabled, retry]);
  useEffect(() => {
    if (!enabled || !Number.isInteger(floor) || !catalogData) { setState({ status: 'idle' }); return; }
    let cancelled = false;
    const controller = new AbortController();
    setState({ status: 'loading', floor, catalogData });
    (async () => {
      const analysis = await loadArtifact();
      const source = analysis.floors[floor].provenance.source_dataset;
      const response = await fetch(source, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error(`Unable to verify the current F${floor} geometry.`);
      const bound = await bindDashboardFloor(analysis, floor, await response.arrayBuffer(), catalogData);
      if (!cancelled) setState({ status: 'ready', floor, catalogData, bound });
    })().catch(error => { if (!cancelled) setState({ status: 'error', floor, catalogData, message: error.message }); });
    return () => { cancelled = true; controller.abort(); };
  }, [enabled, floor, catalogData, retry]);
  const current = !enabled ? { status: 'idle' } : !Number.isInteger(floor) ? { status: 'choose-floor' }
    : !catalogData && catalogError ? { status: 'error', message: `${catalogError}. Analytical source verification cannot proceed.` }
    : state.floor !== floor || state.catalogData !== catalogData || state.status === 'idle' ? { status: 'loading' } : state;
  const bound = current.status === 'ready' ? current.bound : null;
  const selectedMapId = useMemo(() => resolveDashboardFeature(bound, selectedFeature), [bound, selectedFeature]);
  useEffect(() => {
    setSelectionState(current => current?.floor === floor ? current : null);
    if (pendingComparison.current?.floor !== floor) pendingComparison.current = null;
  }, [floor]);
  useEffect(() => {
    if (bound && selectedMapId && !pendingComparison.current) setSelectionState({ floor, selection: { kind: 'feature', id: selectedMapId } });
  }, [bound, selectedMapId, floor]);
  useEffect(() => {
    if (bound && pendingComparison.current?.floor === floor) {
      setSelectionState(pendingComparison.current); pendingComparison.current = null;
    }
  }, [bound, floor]);
  const selection = selectionState?.floor === floor ? selectionState.selection : null;
  const features = useMemo(() => analyticalOverlayFeatures(bound, mode, selection), [bound, mode, selection]);
  return { ...current, selection, features, mode, comparison, building,
    selectComparison: (targetFloor, value, nextMode = value?.dimension || 'standard') => {
      const target = { floor: targetFloor, selection: value };
      pendingComparison.current = targetFloor !== floor || !bound ? target : null;
      setSelectionState(target);
      setMode(nextMode);
    },
    setMode: value => { pendingComparison.current = null; setMode(value); setSelectionState(null); },
    select: value => {
      pendingComparison.current = null;
      setSelectionState({ floor, selection: value });
      if (!value) setMode('standard');
      else if (value.dimension && mode !== 'standard') setMode(value.dimension);
    },
    selectMappedFeature: feature => {
      const id = resolveDashboardFeature(bound, feature);
      if (id) setSelectionState({ floor, selection: { kind: 'feature', id } });
    },
    retry: () => {
      artifactPromise = null; setState({ status: 'idle' }); setRetry(value => value + 1);
      if (!catalogData) retryCatalog?.();
    },
  };
}
