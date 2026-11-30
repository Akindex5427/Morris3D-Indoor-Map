const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));
const out = 'docs/spatial-analysis-phase1/stage-3-remediation';
(async () => {
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const results=[],errors=[];
  const record=(name,evidence={})=>{results.push({name,status:'passed',...evidence});console.log(name);};
  page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{
    window.analysisDecks=()=>[...document.querySelectorAll('#deckgl-wrapper')].map(node=>{
      let fiber=node[Object.keys(node).find(key=>key.startsWith('__reactFiber'))];
      while(fiber){let hook=fiber.memoizedState;while(hook&&typeof hook==='object'){if(hook.memoizedState?.current?.deck)return hook.memoizedState.current.deck;hook=hook.next;}fiber=fiber.return;}
    }).filter(Boolean);
  });
  const ready=async floor=>{
    await page.locator('#sa-floor').selectOption(String(floor));
    await page.locator('.sa-coverage').filter({hasText:artifact.floors[floor].metrics.B.value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}).waitFor({timeout:60000});
  };
  const camera=()=>page.evaluate(()=>analysisDecks().map(deck=>{const v=deck.getViewports()[0];return [v.longitude,v.latitude,v.zoom,v.pitch,v.bearing];}));
  const themeKeys=()=>page.evaluate(()=>analysisDecks().flatMap(deck=>deck.props.layers.flat(Infinity).filter(layer=>layer?.id==='spatial-analysis-theme').flatMap(layer=>layer.props.data.features.map(feature=>feature.properties.__roomSearchKey))));
  try {
    await page.goto('http://127.0.0.1:3004',{waitUntil:'domcontentloaded'});
    await page.locator('#spatial-analysis-launch').click();await ready(1);
    await page.locator('input[name="sa-map-mode"][value="functional"]').check();
    await page.locator('input[name="sa-map-mode"][value="functional"]').focus();await page.keyboard.press('ArrowRight');
    assert(await page.locator('input[name="sa-map-mode"][value="access"]').isChecked());
    await page.getByLabel('Access map legend',{exact:true}).waitFor();
    record('Analytical mode radios support native keyboard navigation');

    await page.getByRole('button',{name:'Plan Route',exact:true}).click();
    await page.locator('#planner-floor-select').selectOption('');
    await page.getByPlaceholder('Search start room...').fill('0174');await page.locator('.route-suggestion-body').first().click();
    await page.getByPlaceholder('Search end room...').fill('0362');await page.locator('.route-suggestion-item-clickable').first().click();
    await page.getByRole('button',{name:'Find Route',exact:true}).click();
    await page.waitForFunction(()=>analysisDecks().length>=2,null,{timeout:60000});
    const route=await page.locator('.route-status-grid').innerText();
    const memberships=[];
    for(const floor of [1,3]){
      await ready(floor);
      const before=await camera();
      await page.locator('input[name="sa-map-mode"][value="functional"]').check();
      const ids=artifact.floors[floor].metrics.C.categories.flatMap(category=>category.feature_ids);
      const expected=ids.map(id=>artifact.floors[floor].features.find(row=>row.feature_id===id).catalog_key).sort();
      await page.waitForFunction(count=>analysisDecks().flatMap(deck=>deck.props.layers.flat(Infinity).filter(layer=>layer?.id==='spatial-analysis-theme').flatMap(layer=>layer.props.data.features)).length===count,expected.length);
      assert.deepEqual((await themeKeys()).sort(),expected);
      assert.deepEqual(await camera(),before);
      assert.equal(await page.locator('.route-status-grid').innerText(),route);
      memberships.push({floor,themed_features:expected.length});
    }
    await page.screenshot({path:`${out}/multi-floor-thematic-route.png`});
    record('New thematic layers follow F1/F3 in the existing two-floor route without changing route or camera',{memberships,deck_count:await page.evaluate(()=>analysisDecks().length)});

    await ready(1);await page.locator('input[name="sa-map-mode"][value="verification"]').check();
    await page.getByRole('button',{name:'Collapse Spatial Analysis',exact:true}).click();
    const pick=await page.evaluate(()=>{
      const wrappers=[...document.querySelectorAll('#deckgl-wrapper')],decks=analysisDecks();
      for(let i=0;i<decks.length;i++){
        const deck=decks[i],rect=wrappers[i].getBoundingClientRect(),viewport=deck.getViewports()[0];
        const layer=deck.props.layers.flat(Infinity).find(layer=>layer?.props.pickable&&layer.props.data?.features?.some(feature=>feature.properties.__roomSearchKey));
        if(!layer)continue;
        for(const feature of layer.props.data.features){
          const ring=feature.geometry.type==='Polygon'?feature.geometry.coordinates[0]:feature.geometry.coordinates[0][0];
          const center=[0,1].map(axis=>(Math.min(...ring.map(point=>point[axis]))+Math.max(...ring.map(point=>point[axis])))/2);
          const z=(ring[0][2]||0)+(typeof layer.props.getElevation==='function'?layer.props.getElevation(feature):layer.props.getElevation||0);
          const [x,y]=viewport.project([...center,z]).map(Math.round);
          if(x<20||y<20||x>rect.width-20||y>rect.height-20)continue;
          const target=document.elementFromPoint(rect.x+x,rect.y+y);
          if(!target?.closest('#deckgl-wrapper')||target.closest('button,aside,select'))continue;
          const hit=deck.pickObject({x,y,radius:0}),key=hit?.object?.properties?.__roomSearchKey;
          if(key&&[[-2,0],[2,0],[0,-2],[0,2]].every(([dx,dy])=>deck.pickObject({x:x+dx,y:y+dy,radius:0})?.object?.properties?.__roomSearchKey===key))return {x:rect.x+x,y:rect.y+y,key};
        }
      }
      return null;
    });
    assert(pick,'Thematic timeline map must remain natively pickable');
    await page.mouse.click(pick.x,pick.y);
    await page.locator('.sa-summary-selection').waitFor();
    const summary=await page.locator('.sa-summary-selection').innerText();
    assert(summary.startsWith('Selected: '));
    await page.getByRole('button',{name:'Expand Spatial Analysis',exact:true}).click();
    await page.locator('.sa-feature-detail').filter({hasText:pick.key}).waitFor();
    assert.equal(await page.locator('.route-status-grid').innerText(),route);
    await page.getByRole('button',{name:'Close Spatial Analysis',exact:true}).click();
    assert.deepEqual(await themeKeys(),[]);
    assert.equal(await page.locator('.route-status-grid').innerText(),route);
    await page.getByRole('button',{name:'Clear Route',exact:true}).click();
    record('Native map picking through verification theme updates details/compact selection; closing restores map and preserves multi-floor route',{pick,summary});
    assert.deepEqual(errors,[]);
  } catch(error){results.push({name:'Execution failure',status:'failed',error:error.stack});console.error(error);await page.screenshot({path:`${out}/integration-remediation-failure.png`});process.exitCode=1;}
  finally{fs.writeFileSync(`${out}/remediation-integration.json`,JSON.stringify({results,errors},null,2)+'\n');await browser.close();}
})();
