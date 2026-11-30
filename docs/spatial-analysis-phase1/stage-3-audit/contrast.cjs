const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({ channel:'chrome', headless:true, args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport:{width:1440,height:1000}, reducedMotion:'reduce' });
  try {
    await page.goto('http://127.0.0.1:3004', { waitUntil:'domcontentloaded' });
    await page.locator('#spatial-analysis-launch').click();
    await page.locator('.sa-coverage').waitFor({timeout:60000});
    await page.locator('#sa-title').focus(); await page.keyboard.press('d');
    await page.waitForFunction(() => document.body.classList.contains('dark-mode'));
    const result = await page.locator('.sa-tabs [aria-selected="true"]').evaluate(node => {
      const parse = str => str.match(/[\d.]+/g).map(Number);
      const style = getComputedStyle(node), parent = getComputedStyle(node.parentElement);
      const fg = parse(style.color), own = parse(style.backgroundColor), under = parse(parent.backgroundColor);
      if (under.length === 4 && under[3] !== 1) throw new Error('An opaque backing is required for this calculation');
      const alpha = own[3] ?? 1;
      const bg = own.slice(0,3).map((value,index) => value * alpha + under[index] * (1-alpha));
      const luminance = values => values.slice(0,3).map(value => value/255).map(value => value <= .04045 ? value / 12.92 : ((value+.055)/1.055)**2.4).reduce((sum,value,index) => sum + value * [.2126,.7152,.0722][index],0);
      const ratio = (Math.max(luminance(fg),luminance(bg))+.05)/(Math.min(luminance(fg),luminance(bg))+.05);
      return { element:node.textContent, foreground:style.color, background:style.backgroundColor, opaque_parent:parent.backgroundColor,
        composite_background:bg, font_size:style.fontSize, font_weight:style.fontWeight, contrast_ratio:ratio,
        method:'sRGB relative luminance; actual translucent button composited over opaque tab strip', full_accessibility_certification:false };
    });
    fs.writeFileSync('docs/spatial-analysis-phase1/stage-3-audit/contrast.json', JSON.stringify(result,null,2)+'\n');
    console.log(JSON.stringify(result));
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
