const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

// Test the code that ships in the single-file application.
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const core=html.split('<script id="core">')[1].split('</script>')[0];
const {blank,example,suggest,documentData,markdown,csv,issueURL}=
  vm.runInNewContext(core+';({blank,example,suggest,documentData,markdown,csv,issueURL})',{URL});
const report=documentData(example,false);
const regression=documentData(example,true);
test('Blank report has no sample text',()=>{
  assert.equal(blank().title,'');
  assert.equal(blank().steps.length,1);
  assert.equal(blank().steps[0],'');
});
test('Severity reflects impact and priority reflects reach',()=>{
  [[3,2],[2,1],[1,0]].forEach((pair,i)=>pair.forEach((expected,j)=>{
    assert.equal(suggest(i,j).severity,['Low','High','Critical'][i]);
    assert.ok(suggest(i,j).priority.startsWith('P'+expected));
  }));
});
test('Report captures both results',()=>{
  assert.ok(markdown(report).includes(example.expected));
  assert.ok(markdown(report).includes(example.actual));
});
test('Regression case omits observed failure and starts unexecuted',()=>{
  assert.ok(markdown(regression).includes('Not run'));
  assert.ok(csv(regression).includes(example.expected));
  assert.ok(!csv(regression).includes(example.actual));
});
test('Renumbers nonempty steps and omits empty URL',()=>{
  const md=markdown(documentData({...example,steps:['Open',' ','Tap'],url:''},false));
  assert.match(md,/1\. Open\n2\. Tap/);
  assert.doesNotMatch(md,/Page URL/);
});
test('Markdown keeps continuation lines in their original numbered step',()=>{
  const steps=['Open the editor\nPaste the sample','   ','Save the report'];
  const md=markdown(documentData({...example,steps},false));
  const section=md.split('\n\n').find(part=>part.startsWith('## Steps to reproduce\n'));
  assert.equal(section,'## Steps to reproduce\n1. Open the editor\n   Paste the sample\n2. Save the report');
});
test('CSV retains Unicode and quotes multiline values',()=>{
  const result=csv(documentData({...example,actual:'தமிழ், "text"\nnext'},false));
  assert.ok(result.includes('"தமிழ், ""text""\nnext"'));
});
test('CSV prefixes formula-like input',()=>{
  for(const value of ['=1+2','+20','-1','@name']){
    assert.ok(csv({...report,title:value}).includes('"\''+value+'"'));
  }
});
test('Markdown escapes embedded markup',()=>{
  assert.ok(markdown({...report,title:'<test>'}).includes('\\<test\\>'));
});
test('GitHub draft includes encoded title, steps and body',()=>{
  const u=new URL(issueURL('https://github.com/org/repo/',{...report,title:'& தமிழ் #1'}));
  assert.equal(u.pathname,'/org/repo/issues/new');
  assert.equal(u.searchParams.get('title'),'& தமிழ் #1');
  assert.ok(u.searchParams.get('body').includes(example.steps[0]));
});
test('Invalid repositories do not generate links',()=>{
  for(const s of ['','https://other.test/org/repo','org/..','foo/bar?x=2','one/two/three']){
    assert.equal(issueURL(s,report),'');
  }
});
