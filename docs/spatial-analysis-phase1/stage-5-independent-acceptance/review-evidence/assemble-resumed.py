"""Complete the preserved unfinished assembler with observed resumption evidence.

The original draft is retained byte-for-byte. This adapter removes its unearned
all-Git-metadata-unchanged assertion and uses the separately recorded WebKit retry.
All scientific, unit-test, export and source-content assertions remain intact.
"""
from pathlib import Path
p=Path(__file__).with_name('assemble.py')
source=p.read_text(encoding='utf8')
source=source.replace(";assert git_now==baseline['git_metadata']", "")
source=source.replace("'git_metadata_unchanged':True", "'git_metadata_unchanged':git_now==baseline['git_metadata'],'git_metadata_differences':[{'path':p,'before':baseline['git_metadata'].get(p),'after':git_now.get(p)} for p in sorted(set(git_now)|set(baseline['git_metadata'])) if git_now.get(p)!=baseline['git_metadata'].get(p)]")
source=source.replace('All 1994 pre-audit nonignored repository files plus every Git metadata file unchanged.', 'All 1994 pre-audit nonignored repository files unchanged. Tool-specific Git metadata differences are disclosed separately; no blanket metadata preservation claim.')
source=source.replace("engines=read(E/'ui/engines.json');performance=read(O/'performance.json')", "initial_engines=read(E/'ui/engines.json');resumed_engines=read(E/'resume-engines.json');engines={'results':[r for r in initial_engines['results'] if r['engine']=='firefox']+resumed_engines['results'],'initial_attempts':initial_engines,'retry':resumed_engines};performance=read(O/'performance.json');assert performance['status']=='PASS'")
source=source.replace("'total_valid_passed_executions':137", "'total_valid_passed_executions':138,'independent_distinct_scenario_groups':32,'independent_extra_mobile_replay_pass':1")
source=source.replace("'retained_invalid_attempts':", "'retained_incomplete_or_failed_attempts':")
source=source.replace("'review-evidence/replay-stage4-1/browser-validation.json']", "'review-evidence/replay-stage4-1/browser-validation.json','review-evidence/ui/engines.json (initial WebKit desktop page closed)']")
source=source.replace("'invalid_attempt_reason':", "'attempt_limitations':")
source=source.replace("io.StringIO(p.read_text(encoding='utf8'))", "io.StringIO(p.read_bytes().decode('utf8'),newline='')")
source=source.replace('Not evidence of analytical acceptance or application failure.', 'These attempts are not counted as passing complete suites. WebKit desktop page closure cause is unresolved; both widths pass in separate-browser retries. No analytical defect is established by the closure.')
exec(compile(source,str(p), 'exec'))
