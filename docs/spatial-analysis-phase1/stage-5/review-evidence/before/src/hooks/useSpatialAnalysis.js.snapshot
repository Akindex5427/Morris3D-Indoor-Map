import { useEffect, useMemo, useRef, useState } from 'react';
import { DASHBOARD_CONTRACT, validateDashboardArtifact, bindDashboardFloor, resolveDashboardFeature } from '../spaceAnalytics/dashboardData';
import { analyticalOverlayFeatures } from '../spaceAnalytics/dashboardModes';
import { verifyBuildingSource } from '../spaceAnalytics/buildingSource';
import { aggregateBuildingAnalysis } from '../spaceAnalytics/buildingAnalysis';
import { createSourceVerificationState } from '../spaceAnalytics/sourceVerificationState';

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
  const verification = useRef(null);
  if (!verification.current) verification.current = createSourceVerificationState(checks => {
    setBuildingInputs(current => ({ ...current, checks }));
  });
  const pendingComparison = useRef(null);
  const current = !enabled ? { status: 'idle' } : !Number.isInteger(floor) ? { status: 'choose-floor' }
    : !catalogData && catalogError ? { status: 'error', message: `${catalogError}. Analytical source verification cannot proceed.` }
    : state.floor !== floor || state.catalogData !== catalogData || state.retry !== retry || state.status === 'idle' ? { status: 'loading' } : state;
  // Withhold the selected floor immediately on a prop/retry transition, before
  // effects start its next request. Display, comparisons and exports share this.
  const comparison = useMemo(() => buildingInputs.checks.map(row => buildingInputs.retry !== retry
    ? { floor: row.floor, state: 'loading', message: `F${row.floor} source verification is pending.` }
    : enabled && row.floor === floor && current.status !== 'ready'
    ? { floor, state: current.status === 'error' ? 'error' : 'loading', message: current.message || `F${floor} source verification is pending.` }
    : row), [buildingInputs.checks, buildingInputs.retry, retry, enabled, floor, current.status, current.message]);
  const building = useMemo(() => enabled && buildingInputs.artifact ? aggregateBuildingAnalysis({
    floorResults: buildingInputs.artifact.floors, manifest: buildingInputs.artifact.manifest,
    checks: comparison, artifactSha256: DASHBOARD_CONTRACT.artifactSha256,
  }) : null, [enabled, buildingInputs.artifact, comparison]);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const controller = new AbortController();
    const proofs = verification.current;
    const requests = proofs.reset(Array.from({ length: 8 }, (_, floor) => floor));
    setBuildingInputs(current => ({ ...current, artifact: null }));
    loadArtifact().then(artifact => {
      if (cancelled) return;
      setBuildingInputs(current => ({ ...current, artifact, retry }));
      return Promise.all(artifact.floors.map(async result => {
      const request = requests.find(row => row.floor === result.floor);
      if (!proofs.current(request)) return;
      let row;
      try {
        const response = await fetch(result.provenance.source_dataset, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error(`Unable to verify F${result.floor} source.`);
        row = await verifyBuildingSource(result, await response.arrayBuffer());
      } catch (error) { row = { floor: result.floor, state: 'error', message: error.message }; }
      if (!cancelled) proofs.settle(request, row);
      }));
    }).catch(error => {
      if (!cancelled) {
        requests.forEach(request => proofs.settle(request, { state: 'error', message: error.message }));
        setBuildingInputs(current => ({ ...current, artifact: null, retry }));
      }
    });
    return () => {
      cancelled = true; controller.abort(); requests.forEach(request => proofs.cancel(request));
      setBuildingInputs(current => ({ ...current, artifact: null }));
    };
  }, [enabled, retry]);
  useEffect(() => {
    if (!enabled || !Number.isInteger(floor)) { setState({ status: 'idle' }); return; }
    const proofs = verification.current;
    const request = proofs.begin(floor);
    if (!catalogData) {
      setState({ status: 'idle' });
      if (catalogError) proofs.settle(request, { state: 'error', message: `${catalogError}. Analytical source verification cannot proceed.` });
      return () => proofs.cancel(request);
    }
    let cancelled = false;
    const controller = new AbortController();
    setState({ status: 'loading', floor, catalogData, retry });
    (async () => {
      const analysis = await loadArtifact();
      const source = analysis.floors[floor].provenance.source_dataset;
      const response = await fetch(source, { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error(`Unable to verify the current F${floor} geometry.`);
      const bytes = await response.arrayBuffer();
      const row = await verifyBuildingSource(analysis.floors[floor], bytes);
      const bound = await bindDashboardFloor(analysis, floor, bytes, catalogData);
      if (!cancelled && proofs.settle(request, row)) setState({ status: 'ready', floor, catalogData, retry, bound });
    })().catch(error => {
      if (!cancelled && proofs.settle(request, { state: 'error', message: error.message })) {
        setState({ status: 'error', floor, catalogData, retry, message: error.message });
      }
    });
    return () => { cancelled = true; controller.abort(); proofs.cancel(request); };
  }, [enabled, floor, catalogData, catalogError, retry]);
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
