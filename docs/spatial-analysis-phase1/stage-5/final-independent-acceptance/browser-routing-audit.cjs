const fs = require('node:fs');
const assert = require('node:assert/strict');
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const out = 'docs/spatial-analysis-phase1/stage-5/final-independent-acceptance';
const contract = JSON.parse(fs.readFileSync('src/utils/__fixtures__/f1-routing-contracts.json','utf8'));
const results = [], errors = [], logs = [], pending = [];
(async () => {
  const browser = await pw.chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page = await browser.newPage({viewport:{width:1440,height:1000}});
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{
    if (message.text().startsWith('[Route]')) pending.push(Promise.all(message.args().map(arg=>arg.jsonValue())).then(args=>logs.push(args)));
  });
  await page.addInitScript(() => {
    window.optionCDecks = () => {
      const decks=[];
      for (const wrapper of document.querySelectorAll('#deckgl-wrapper')) {
        let fiber=wrapper[Object.keys(wrapper).find(k=>k.startsWith('__reactFiber'))];
        while(fiber){let hook=fiber.memoizedState,found=false;while(hook&&typeof hook==='object'){const deck=hook.memoizedState?.current?.deck;if(deck){decks.push(deck);found=true;break;}hook=hook.next;}if(found)break;fiber=fiber.return;}
      }
      return decks;
    };
  });
  try {
    for (const destination of contract.currentNames) {
      await page.goto('http://127.0.0.1:3013',{waitUntil:'domcontentloaded'});
      await page.getByRole('button',{name:'F1',exact:true}).click({timeout:60000});
      await page.getByRole('button',{name:'Plan Route',exact:true}).click();
      await page.locator('#planner-floor-select').selectOption('1');
      await page.getByPlaceholder('Search start room...').fill('0161');
      await page.locator('.route-suggestion-body').first().click();
      await page.getByPlaceholder('Search end room...').fill(destination.name);
      await page.locator('.route-suggestion-item-clickable').first().click();
      const startInput = await page.locator('#planner-start-input').inputValue();
      const endInput = await page.locator('#planner-end-input').inputValue();
      assert(startInput.includes('Information Desk'));
      assert.equal(endInput,destination.name);
      await page.getByRole('button',{name:'Find Route',exact:true}).click();
      await page.locator('.route-status-grid').waitFor({timeout:60000});
      const text=await page.locator('.route-status-grid').innerText();
      assert(text.includes(destination.name)&&text.includes('0161'));
      await Promise.all(pending);
      const computed=logs.filter(row=>row[0]==='[Route] Router result:').at(-1)?.[1];
      assert.equal(computed?.success,true);
      assert(computed.coordinates.length>1);
      assert(computed.debug.renderedSegments.length>0);
      assert(computed.debug.renderedSegments.every(segment=>segment.valid&&!segment.intersectsObstacle));
      const end=contract.physical[destination.physicalKey].resolved;
      assert.deepEqual(computed.debug.finalGraphEnd,end);
      assert.deepEqual(computed.coordinates.at(-1),end);
      await page.screenshot({path:out+`/review-evidence/browser-route-${destination.objectId}.png`});
      results.push({id:`UI-F1-17-to-${destination.objectId}`,result:'PASS',assertions:['Current source names selected through UI','Successful route with nonempty coordinates and valid segment diagnostics','Computed endpoint equals authenticated graph-resolved target'],selected_start:startInput,selected_end:endInput,statusText:text,computed,scope:'Actual UI with unchanged production code; exact technical graph route only, no physical access certification.'});
      await page.getByRole('button',{name:'Clear Route',exact:true}).click();
      await page.waitForFunction(()=>!document.querySelector('.route-status-grid'));
    }
    // Observe the actual all-floor display source separately from source-name route selection.
    await page.getByRole('button',{name:'F-All',exact:true}).click();
    await page.waitForTimeout(1000);
    const displayed=await page.evaluate(()=>optionCDecks().flatMap(d=>d.props.layers.flat(Infinity).flatMap(l=>(l?.props.data?.features??[]).filter(f=>Number(f.properties?.level)===1&&[227,287].includes(f.properties?.OBJECTID)).map(f=>({layer:l.id,properties:f.properties})))));
    results.push({id:'UI-F-ALL-source-observation',result:'OBSERVED',assertions:['All-floor rendered layer carries historical names'],displayed,scope:'Separate pre-existing display/source inconsistency; no combined export edits authorized.'});
    assert.deepEqual(errors,[]);
  } catch(error) {
    results.push({id:'browser-execution',result:'FAIL',error:error.stack});
    await page.screenshot({path:out+'/review-evidence/browser-failure.png'}).catch(()=>{});
    process.exitCode=1;
  } finally {
    await Promise.all(pending);
    fs.writeFileSync(out+'/browser-results.json',JSON.stringify({browser:browser.version(),results,errors,routeLogs:logs},null,2)+'\n');
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
