from pathlib import Path
import os,json,sys,importlib.util
O=Path('docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation');E=O/'review-evidence';F=E/'figures';F.mkdir(exist_ok=True)
os.environ['MPLCONFIGDIR']=str((E/'matplotlib-cache').resolve())
# The installed matplotlib lacks standalone packaging; reuse pip's installed
# vendored copy in this process only. No dependency installation or file edits.
if importlib.util.find_spec('packaging') is None:
 sys.path.insert(0,str(Path(importlib.util.find_spec('pip._vendor.packaging').origin).parent.parent))
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon as Patch
from matplotlib.lines import Line2D
import numpy as np
d=json.loads((E/'figure-data.json').read_text());features={r['key']:r for r in d['features']};anchors={r['id']:r for r in d['anchor_points']};routes={r['id']:r for r in d['projection_samples']}
ORIGIN=np.array([304230.,4176500.]);H='#6d28d9';C='#c26700';D='#007f78';NH='#1167a4';NC='#b73563'
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10,'axes.titlesize':14,'figure.facecolor':'#ffffff','svg.fonttype':'none'})
def polys(g):return [g['coordinates']] if g['type']=='Polygon' else g['coordinates'] if g['type']=='MultiPolygon' else []
def drawpoly(ax,g,fc='none',ec='#c9cfd5',alpha=1,lw=.5,ls='-',z=1,hatch=None):
 for poly in polys(g):
  for i,ring in enumerate(poly):ax.add_patch(Patch(np.array(ring)[:,:2]-ORIGIN,closed=True,facecolor=fc if i==0 else 'white',edgecolor=ec,alpha=alpha,linewidth=lw,linestyle=ls,zorder=z,hatch=hatch))
def lines(ax,g,color='#929da8',lw=.55,alpha=.55,ls='-',z=2):
 arrays=[g['coordinates']] if g['type']=='LineString' else g['coordinates']
 for ar in arrays:
  a=np.array(ar)[:,:2]-ORIGIN;ax.plot(a[:,0],a[:,1],color=color,lw=lw,alpha=alpha,ls=ls,zorder=z)
def setup(ax,label='current',obstacles=False,zoom=False):
 ctx=d['contexts'][label]
 for row in ctx['rooms']:drawpoly(ax,row['geometry'],fc='#e9edf1',ec='#b7c0c9',alpha=.45,lw=.3)
 if obstacles:
  for g in ctx['obstacles']:drawpoly(ax,g,fc='#efa4a4',ec='#a63d3d',alpha=.35,lw=.4,z=2,hatch='///')
 for g in ctx['centerlines']:lines(ax,g)
 ax.set_aspect('equal',adjustable='box');ax.set_xlim(-9,102);ax.set_ylim(-8,100)
 if zoom:ax.set_xlim(42,66);ax.set_ylim(12,30)
 ax.grid(color='#dce1e5',lw=.4,alpha=.7);ax.set_axisbelow(True);ax.set_xlabel('Easting offset (m)');ax.set_ylabel('Northing offset (m)')
 ax.annotate('Grid N',xy=(.95,.91),xytext=(.95,.79),xycoords='axes fraction',ha='center',arrowprops=dict(arrowstyle='-|>',lw=1.5,color='#253346'),fontsize=9)
 if not zoom:
  ax.plot([2,12],[2,2],color='#253346',lw=3);ax.text(7,4,'10 m',ha='center',fontsize=8)
def highlight(ax,key,color,alpha=.25,ls='-',lw=2):drawpoly(ax,features[key]['projected_geometry'],fc=color,ec=color,alpha=alpha,lw=lw,ls=ls,z=4)
def point(ax,xy,color,label=None,offset=(7,7),marker='o',size=65):
 q=np.array(xy)-ORIGIN;ax.scatter([q[0]],[q[1]],s=size,c=color,edgecolors='white' if marker!='x' else color,linewidths=1.2,marker=marker,zorder=10)
 if label:ax.annotate(label,q,xytext=offset,textcoords='offset points',fontsize=9,color=color,bbox=dict(boxstyle='round,pad=.3',fc='white',alpha=.94,ec=color,lw=.6),arrowprops=dict(arrowstyle='-',color=color,lw=.8),zorder=12)
def labelroom(ax,key,text,color,offset=(0,0)):
 q=np.array(features[key]['centroid_utm'])-ORIGIN;ax.annotate(text,q,xytext=offset,textcoords='offset points',ha='center',fontsize=9,fontweight='medium',color=color,bbox=dict(boxstyle='round,pad=.35',fc='white',ec=color,lw=.7,alpha=.97),arrowprops=dict(arrowstyle='-',color=color,lw=.8),zorder=12)
def desk(ax,label):
 ids=range(15,22) if label=='introduction' else range(17,24);field='FID' if label=='introduction' else 'OBJECTID'
 for i in ids:highlight(ax,f'{label}:rooms:{field}:{i}',D,alpha=.55,lw=1)
 key=f'{label}:rooms:{field}:{next(iter(ids))}';point(ax,anchors[key]['resolved'],D,'Desk graph approach\n'+field+' '+('15–21' if label=='introduction' else '17–23'),offset=(-125,34),size=80)
def footer(fig,labels=('current',),extra=''):
 info=[]
 for label in labels:
  c=d['contexts'][label];info.append(f"{label}: commit {c['source_revision'][:12]} | F1 source SHA-256 {c['rooms_sha256']}")
 fig.text(.035,.012,'GeoJSON-derived spatial overlay • F1 • EPSG:32616 metres, origin E304230/N4176500\n'+'\n'.join(info)+'\nRooms: rooms-level-01-WGS.geojson; graph: room_level_1_centerlines.geojson at stated commit. Historical FID / current individual-floor OBJECTID.\n'+extra,fontsize=7.1,color='#495766',va='bottom')
def save(fig,name,labels=('current',),extra=''):
 footer(fig,labels,extra);fig.savefig(F/(name+'.png'),dpi=300,facecolor='white');fig.savefig(F/(name+'.svg'),facecolor='white');plt.close(fig)
def layout(ax,label):
 setup(ax,label);old=label=='introduction';hon='introduction:rooms:FID:147' if old else 'current:rooms:OBJECTID:98';cte='introduction:rooms:FID:87' if old else 'current:rooms:OBJECTID:164'
 hc,cc=(H,C) if old else (NH,NC);highlight(ax,hon,hc);highlight(ax,cte,cc);desk(ax,label)
 labelroom(ax,hon,('Historical University Honors\nFID147 (later individual OID164)' if old else 'Current University Honors\nOBJECTID98 • room0181'),hc,offset=(-18,-25) if old else (52,-38))
 labelroom(ax,cte,('Historical CTE\nFID87 (later individual OID98)' if old else 'Current CTE\nOBJECTID164 • room0110'),cc,offset=(50,-38) if old else (-15,-25))
 for key,col in [(hon,hc),(cte,cc)]:point(ax,anchors[key]['resolved'],col,marker='o')
 ax.legend(handles=[Line2D([0],[0],color=hc,lw=4,label='University Honors footprint'),Line2D([0],[0],color=cc,lw=4,label='CTE footprint'),Line2D([0],[0],color=D,lw=4,label='Seven desk features'),Line2D([0],[0],color='#929da8',lw=1,label='Source centerlines'),Line2D([0],[0],marker='o',color='none',markerfacecolor='#253346',label='Resolved graph anchor')],loc='upper left',fontsize=8,framealpha=.98)
fig,ax=plt.subplots(figsize=(12,10));fig.subplots_adjust(bottom=.15,top=.91);layout(ax,'introduction');ax.set_title('Figure 1 · Historical F1 at the first reachable test revision\nMay 5, 2026 snapshot — individual-floor FID namespace',pad=14);save(fig,'figure-1-historical-f1',('introduction',),'Historical feature labels are evidence, not current visitor guidance. Anchors are graph points, not surveyed doors.')
fig,ax=plt.subplots(figsize=(12,10));fig.subplots_adjust(bottom=.15,top=.91);layout(ax,'current');ax.set_title('Figure 2 · Current authenticated F1\nCurrent individual-floor OBJECTID namespace',pad=14);save(fig,'figure-2-current-f1',extra='Desk17–23 are owner-classified staff service workspace; public approach belongs to surrounding common space.')
fig,ax=plt.subplots(figsize=(12,10));fig.subplots_adjust(bottom=.17,top=.91);setup(ax)
for key,color in [('current:rooms:OBJECTID:164',NC),('current:rooms:OBJECTID:98',NH)]:highlight(ax,key,color,alpha=.23,lw=3)
for key,color in [('introduction:rooms:FID:147',H),('introduction:rooms:FID:87',C)]:drawpoly(ax,features[key]['projected_geometry'],ec=color,alpha=1,lw=1.7,ls='--',z=6)
labelroom(ax,'current:rooms:OBJECTID:164','Same western footprint\nold Honors FID147 → current CTE164\nExact individual-source geometry',H,offset=(-10,-25))
labelroom(ax,'current:rooms:OBJECTID:98','Same eastern footprint\nold CTE FID87 → current Honors98\nExact individual-source geometry',NH,offset=(45,-40))
desk(ax,'current');ax.set_title('Figure 3 · Historical and current footprints overlaid\nThe two department labels changed; these individual polygons did not',pad=14)
ax.legend(handles=[Line2D([0],[0],color=NC,lw=4,label='Current CTE164 (solid)'),Line2D([0],[0],color=H,lw=2,ls='--',label='Historical Honors FID147 (dashed)'),Line2D([0],[0],color=NH,lw=4,label='Current Honors98 (solid)'),Line2D([0],[0],color=C,lw=2,ls='--',label='Historical CTE FID87 (dashed)')],loc='upper left',fontsize=8,framealpha=.98)
save(fig,'figure-3-footprint-overlay',('introduction','current'),'Geometric correspondence does not establish owner-approved semantic identity. Combined OID287/227 are near-exact, not exact: see geometry-comparison.json.')
fig,(ax,zoom)=plt.subplots(1,2,figsize=(16,9),gridspec_kw={'width_ratios':[1.05,1]});fig.subplots_adjust(bottom=.19,top=.88,wspace=.18)
setup(ax);highlight(ax,'current:rooms:OBJECTID:164',NC);highlight(ax,'current:rooms:OBJECTID:98',NH);desk(ax,'current');ax.set_title('F1 anchor context')
setup(zoom,zoom=True);highlight(zoom,'current:rooms:OBJECTID:164',NC);highlight(zoom,'current:rooms:OBJECTID:98',NH);zoom.set_title('Southern approaches · enlarged')
hp=anchors['introduction:rooms:FID:147'];cp=anchors['introduction:rooms:FID:87'];currenth=anchors['current:rooms:OBJECTID:98'];currentc=anchors['current:rooms:OBJECTID:164']
for a in [ax,zoom]:
 point(a,hp['encoded'][0]['utm'],H,marker='x',size=85);point(a,cp['encoded'][0]['utm'],C,marker='x',size=85);point(a,currentc['resolved'],NC,size=95);point(a,currenth['resolved'],NH,size=95)
def zoomlabel(xy,text,color,at,align='left'):
 zoom.annotate(text,np.array(xy)-ORIGIN,xytext=at,textcoords='axes fraction',ha=align,va='top',fontsize=8.5,color=color,bbox=dict(boxstyle='round,pad=.35',fc='white',ec=color,lw=.7,alpha=.98),arrowprops=dict(arrowstyle='-',color=color,lw=.9),zorder=12)
zoomlabel(hp['encoded'][0]['utm'],'Old Honors raw encoded\n−89.220528346, 37.715044173',H,(.02,.95))
zoomlabel(currenth['resolved'],'Old CTE resolved = current Honors98\n0.000 m physical-endpoint change',NH,(.98,.76),'right')
zoomlabel(currentc['resolved'],'Old Honors resolved = current CTE164\n1.690 m from raw reference',NC,(.02,.13))
zoomlabel(cp['encoded'][0]['utm'],'Old CTE raw encoded\n−89.220440271, 37.715044367',C,(.98,.32),'right')
u=np.array(currentc['resolved'])-ORIGIN;v=np.array(currenth['resolved'])-ORIGIN;zoom.annotate('',xy=v+np.array([0,-1.5]),xytext=u+np.array([0,-1.5]),arrowprops=dict(arrowstyle='<->',color='#253346'));zoom.text((u[0]+v[0])/2,u[1]-2.5,'4.915 m between resolved destinations',ha='center',fontsize=8,bbox=dict(fc='white',ec='none',alpha=.9))
fig.suptitle('Figure 4 · Raw encoded coordinates and resolved graph anchors are different concepts',fontsize=16)
save(fig,'figure-4-anchor-comparison',('introduction','current'),'Crosses: raw line endpoints. Circles: actual resolved graph endpoints. Old Honors reference → current named Honors:6.603 m. No surveyed door coordinates available.')
fig,axes=plt.subplots(1,2,figsize=(17,10));fig.subplots_adjust(bottom=.17,top=.9,wspace=.12)
for ax,scenario in zip(axes,['A','B']):
 setup(ax,obstacles=True);highlight(ax,'current:rooms:OBJECTID:164',NC,alpha=.16);highlight(ax,'current:rooms:OBJECTID:98',NH,alpha=.16);desk(ax,'current')
 routeids=['P03-historical-Honors-footprint-current-graph','P04-historical-CTE-footprint-current-graph'] if scenario=='A' else ['P01-current-desk-to-Honors98','P02-current-desk-to-CTE164']
 for id,color in zip(routeids,[H,C]):
  r=routes[id];a=np.array(r['route'])-ORIGIN;ax.plot(a[:,0],a[:,1],color=color,lw=2.7,ls='-' if color==H else '--',zorder=8);point(ax,r['start'],D,marker='s',size=65);point(ax,r['end'],color,marker='o',size=75)
 ax.set_title(('A · Preserve historical physical destinations' if scenario=='A' else 'B · Preserve current named destinations')+'\nTwo actual desk-to-destination routes',fontsize=12)
 labelroom(ax,'current:rooms:OBJECTID:164',('Old Honors destination → CTE164' if scenario=='A' else 'Current CTE164 destination'),H if scenario=='A' else C,offset=(-8,-25));labelroom(ax,'current:rooms:OBJECTID:98',('Old CTE destination → Honors98' if scenario=='A' else 'Current Honors98 destination'),C if scenario=='A' else H,offset=(20,-40))
 ax.legend(handles=[Line2D([0],[0],color=H,lw=2,label='Honors interpretation route'),Line2D([0],[0],color=C,lw=2,ls='--',label='CTE interpretation route'),Line2D([0],[0],color='#c45757',lw=5,alpha=.6,label='Supplied obstacle polygons'),Line2D([0],[0],marker='s',color=D,label='Actual graph start at desk approach')],loc='upper left',fontsize=8,framealpha=.98)
fig.suptitle('Figure 5 · Candidate routes — neither option is owner-approved',fontsize=17)
save(fig,'figure-5-candidate-routes',extra='Both destination routes succeed. Independent EPSG:32616 line/polygon checks find no intersections with supplied obstacles. This is not a surveyed accessibility/egress certification.')
fig,axes=plt.subplots(1,2,figsize=(17,10));fig.subplots_adjust(bottom=.2,top=.88,wspace=.13);layout(axes[0],'introduction');layout(axes[1],'current');axes[0].set_title('THEN · historical test source');axes[1].set_title('NOW · current authenticated source');fig.suptitle('Owner review sheet · same physical polygons, different department labels',fontsize=18)
fig.text(.5,.105,'Western footprint: old University Honors → current CTE164      |      Eastern footprint: old CTE → current University Honors98',ha='center',fontsize=11,color='#253346')
save(fig,'owner-side-by-side',('introduction','current'),'Decision needed: preserve the old physical destinations, current named destinations, or separate the contracts. All approval fields remain UNDECIDED.')
manifest=[{'figure':p.stem,'path':p.as_posix(),'bytes':p.stat().st_size} for p in sorted(F.glob('*'))]
(E/'figure-manifest.json').write_text(json.dumps({'kind':'GeoJSON-derived spatial overlays, not architectural floor plans','crs':'EPSG:32616','figures':manifest,'orientation':'Grid north up; scale/coordinate origin shown on each sheet'},indent=2)+'\n',encoding='utf8')
print(json.dumps({'figures':len(manifest),'directory':F.as_posix()}))
