// Run against a dedicated local browser. See docs/README.md.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
 const remote=process.env.STUDIO_TEST_PORT;
 const browser=remote ? await chromium.connectOverCDP('http://127.0.0.1:'+Number(remote)) : await chromium.launch();
 const page=await browser.newPage({viewport:{width:1440,height:960},acceptDownloads:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 try{
 await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
 await page.click('[data-mode="2"]');
 await page.click('[data-i="4"]');
 await page.click('#turn');
 assert.match(await page.innerText('#info'),/980 × 1100/);
 for(let i=1;i<4;i++){
 await page.locator('.suite a').nth(i).click();
 await page.waitForLoadState('load');
 if(i===1){
 assert.match(await page.innerText('strong'),/13.757/);
 await page.locator('input').last().press('Home');
 assert.match(await page.innerText('strong'),/14.040/);
 await page.click('button');
 }
 if(i===2){
 assert.match(await page.innerText('h2'),/Overlap/);
 await page.click('#turn');assert.match(await page.innerText('h2'),/190.0/);
 await page.click('#demo');
 if(process.env.STUDIO_PREVIEW)await page.screenshot({path:process.env.STUDIO_PREVIEW});
 }
 if(i===3){
 await page.click('#drawing');
 for(const a of [90,0]){
 for(const [button,ext] of [['#save','svg'],['#cad','dxf']]){
 const [dl]=await Promise.all([page.waitForEvent('download'),page.click(button)]);
 const name='CP-005-'+a+'deg.'+ext;
 assert.equal(dl.suggestedFilename(),name);
 const read=f=>require('node:fs').readFileSync(f,'utf8').replaceAll('\r','').trim();
 assert.equal(read(await dl.path()),read(path.resolve(__dirname,'../examples',name)));
 }
 await page.click('#rotate');
 }
 }
 }
 await page.locator('.suite a').first().click();
 await page.waitForSelector('#plane');
 assert.deepEqual(errors,[]);
 console.log('Passed navigation, rotation, area, clearance and four export checks.');
 }finally{await page.close();await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
