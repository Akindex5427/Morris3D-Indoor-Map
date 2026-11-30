import json
from pathlib import Path
out=Path('docs/spatial-analysis-phase1/stage-5')
r=json.loads((out/'baseline-tests.json').read_text())
assert (r['numTotalTests'],r['numPassedTests'],r['numFailedTests'],r['numPendingTests'])==(474,456,18,0)
prior=Path('docs/spatial-analysis-phase1/stage-1-review/TEST-FAILURES.md').read_text(encoding='utf-8-sig')
causes={row.split('|')[2].strip().strip('`'):row.split('|')[5].strip() for row in prior.splitlines() if row.startswith('| `src/')}
rows=[]
for suite in r['testResults']:
 for t in suite['assertionResults']:
  if t['status']!='failed':continue
  name=t['fullName']; file=suite['name'].replace('\\','/').split('/Morris3D-IndoorMap/')[-1]
  scientific='floorSynchronization' in file or 'relationships' in file
  route='routeAnchors' in file
  category='fixture/source-version drift' if scientific else 'obsolete fixture labels; route assertions not reached' if route else 'display fallback gap'
  impact='Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.' if scientific else 'Requested route assertions do not execute; live routing tested separately.' if route else 'F2:266 and F6:143/144 use the existing default display color.'
  correction='Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.' if scientific else 'Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.' if route else 'Confirm intended Emergency Exit display convention; combined export contains no named emergency-exit color reference.'
  rows.append(dict(id=f'S5-H{len(rows)+1:02}',file=file,test=name,first_known='Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review',first_evidence='docs/spatial-analysis-phase1/stage-1-review/test-comparison.json',mechanism=t['failureMessages'][0],prior_analysis=causes.get(name,'See fresh failure and source inspection'),reproducible=True,cause=category,user_impact=impact,severity='MEDIUM' if scientific or route else 'LOW',risk='Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.',recommended_correction=correction,authorization='Investigation authorized; ambiguous expected behavior and protected source changes deferred.',disposition='OPEN; test retained unchanged'))
assert len(rows)==18
(out/'review-evidence/triage-before.json').write_text(json.dumps(rows,indent=2)+'\n')
text='# Stage 5 regression triage\n\nFresh valid baseline: 474 tests, 456 passed, 18 failed, zero skipped. Build exit 0; existing browser baseline 28 passed. The first attempted full run was invalidated because evidence backups were discoverable as tests; unchanged bytes now have `.snapshot` extensions. Its raw output is retained separately and excluded from valid result counts.\n\nThe Stage 1 master reproduction establishes the earliest known failing baseline. Current reproduction, code inspection and the geometry/color probe independently establish the present causes.\n\n'
for row in rows:
 text+=f"## {row['id']} — {row['file']}\n\n**{row['test']}**\n\n"+'\n\n'.join(f'**{k}:** {row[k]}' for k in ['first_known','first_evidence','prior_analysis','reproducible','cause','user_impact','severity','risk','recommended_correction','authorization','disposition'])+'\n\nFresh failure:\n```text\n'+row['mechanism'].split('\n    at ')[0]+'\n```\n\n'
text+='## Proposed scope recorded before changes\n\nRepair S4-AR-02 in `review/spatial-analysis-stage4-browser.cjs` and `review/spatial-analysis-integration.cjs`: await native local English voice discovery and rendered idle status before taking the complete correspondence-panel snapshot. Preserve every existing analytical, camera, routing, overlap and text equality assertion. No audio mocking, source/data/configuration changes or weakened assertions. The real native voice requirement remains explicit; an environment without that capability must report the limitation.\n\nAll 18 historical tests remain enabled and unchanged. Unique cross-export geometry matches alone do not establish current semantic room identity: legacy University Honors points to current Center for Teaching Excellence (0110). Blind suffix/name aliasing is unsafe. No approved emergency-exit color was found. F6 migration rejects unrelated F0 drift as designed; historical relationship counts require identity reconciliation, not replacement with current outputs. See `review-evidence/triage-probe.json`.\n\nAny additional Stage 5C/D correction requires fresh evidence and a recorded scope.\n'
(out/'REGRESSION-TRIAGE.md').write_text(text,encoding='utf8')
(out/'review-evidence/5A-proposed-scope.md').write_text(text,encoding='utf8')
print('18 exact failures triaged; 5A scope saved before source changes.')
