import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createAssistantServer} from '../server.mjs';
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const scripts=Array.from(page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
const {example,aiInput,parseSuggestion,makePrompt,aiTasks}=vm.runInNewContext(scripts[0]+';({example,aiInput,parseSuggestion,makePrompt,aiTasks})');
const input=aiInput(example);

test('Both inline scripts parse',()=>{
  assert.equal(scripts.length,2);
  for(const script of scripts)new vm.Script(script);
});
test('All five tasks omit URL and environment and have a readable format',()=>{
  assert.equal(Object.keys(aiTasks).length,5);
  for(const task of Object.keys(aiTasks)){
    const prompt=makePrompt(task,input);
    assert.ok(!prompt.includes(example.url)&&!prompt.includes(example.environment));
    assert.ok(prompt.includes(example.title));
    const answer=aiTasks[task][2]||input;
    assert.equal(JSON.stringify(parseSuggestion(task,input,JSON.stringify(answer))),JSON.stringify(answer));
  }
});
test('Tamil text and mixed-language steps survive prompt assembly',()=>{
  const tamil=aiInput({...example,actual:'விலை தவறாக உள்ளது',steps:['Sort அழுத்தவும்','  ']});
  assert.ok(makePrompt('translate',tamil).includes(tamil.actual));
  assert.equal(tamil.steps.length,1);
  assert.throws(()=>parseSuggestion('translate',tamil,JSON.stringify({...tamil,steps:['A','B']})));
});
test('Accept JSON in a Markdown fence',()=>{
  const answer='```json\n{"title":"Wrong price"}\n```';
  assert.equal(parseSuggestion('title',input,answer).title,'Wrong price');
});
test('Reject malformed, excessive or unexpected fields and invalid severity',()=>{
  for(const text of ['','null','[]','{"title":42}','{"title":"A","url":"bad"}','{"title":"A","__proto__":{}}','a'.repeat(32001)])
    assert.throws(()=>parseSuggestion('title',input,text));
  assert.throws(()=>parseSuggestion('severity',input,'{"severity":"high","reason":"test"}'));
  assert.throws(()=>parseSuggestion('test',input,'{"title":"a","steps":[],"expected":"b"}'));
});
test('Do not start without a key',()=>assert.throws(()=>createAssistantServer({})));

async function local(t,send){
  const srv=createAssistantServer({key:'unit-test-key',send});
  await new Promise(resolve=>srv.listen(0,'127.0.0.1',resolve));
  t.after(()=>srv.close());
  const origin='http://127.0.0.1:'+srv.address().port;
  const post=(body,source=origin)=>fetch(origin+'/api/gemini',{method:'POST',headers:{origin:source,'Content-Type':'application/json'},body});
  return {origin,post};
}
test('Only the local HTML page is served, with no API key',async t=>{
  const {origin}=await local(t);
  const html=await (await fetch(origin)).text();
  assert.ok(html.includes('<meta name="local-assistant"'));
  assert.ok(!html.includes('unit-test-key'));
  assert.equal((await fetch(origin+'/server.mjs')).status,404);
});
test('Block cross-origin requests and invalid input before contacting Gemini',async t=>{
  let calls=0;
  const {post}=await local(t,()=>{calls++});
  assert.equal((await post('{"prompt":"a"}','https://example.com')).status,403);
  assert.equal((await post('invalid')).status,400);
  assert.equal((await post('a'.repeat(41000))).status,413);
  assert.equal(calls,0);
});
test('Gemini API request and response use the expected structure',async t=>{
  let received;
  const {post}=await local(t,async(url,params)=>{
    received={url,params};
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'omit'},{text:'{"title":"New title"}'}]}}]});
  });
  const response=await post('{"prompt":"edit"}');
  assert.equal((await response.json()).text,'{"title":"New title"}');
  assert.ok(received.url.endsWith(':generateContent'));
  assert.equal(received.params.headers['x-goog-api-key'],'unit-test-key');
  assert.equal(JSON.parse(received.params.body).contents[0].parts[0].text,'edit');
});
test('Quota and blocked answers are handled without reflecting service errors',async t=>{
  const {post}=await local(t,async()=>new Response('private details',{status:429}));
  const res=await post('{"prompt":"edit"}');
  assert.equal(res.status,429);
  assert.ok(!(await res.text()).includes('private details'));
  const blocked=await local(t,async()=>Response.json({candidates:[]}));
  assert.equal((await blocked.post('{"prompt":"edit"}')).status,502);
});
