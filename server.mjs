// Optional local API mode. Never expose this service as a public proxy.
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const page=readFileSync(new URL('./index.html',import.meta.url),'utf8')
  .replace('<head>','<head><meta name="local-assistant" content="enabled">');

export function createAssistantServer({key,model='gemini-3.1-flash-lite',send=fetch}){
  if(!key?.trim())throw Error('Set GEMINI_API_KEY in your terminal before starting.');
  if(!/^gemini-[a-z0-9.-]+$/.test(model))throw Error('Invalid GEMINI_MODEL');
  return createServer(async(req,res)=>{
    const host='127.0.0.1:'+req.socket.localPort;
    function finish(code,data,type='application/json'){
      res.writeHead(code,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store',
        'X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
        'Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"});
      res.end(type==='application/json'?JSON.stringify(data):data);
    }
    if(req.headers.host!==host)return finish(403,{error:'Host denied'});
    if(req.method==='GET'&&['/','/index.html'].includes(req.url))return finish(200,page,'text/html');
    if(req.method!=='POST'||req.url!=='/api/gemini')return finish(404,{error:'Unknown route'});
    if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')
      return finish(403,{error:'Local browser requests only'});
    let prompt;
    try{
      let body='';
      req.setEncoding('utf8');
      for await(const part of req){
        body+=part;
        if(body.length>40000)return finish(413,{error:'Input too long'});
      }
      prompt=JSON.parse(body).prompt;
      if(typeof prompt!=='string'||!prompt.trim()||prompt.length>16000)throw Error();
    }catch{return finish(400,{error:'Invalid input'})}
    try{
      const result=await send('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(40000),
        headers:{'Content-Type':'application/json','x-goog-api-key':key},
        body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],
          generationConfig:{responseMimeType:'application/json'}})
      });
      if(result.status===429)return finish(429,{error:'Quota exceeded'});
      if(!result.ok)throw Error();
      const candidate=(await result.json()).candidates?.[0];
      const text=candidate?.content?.parts?.filter(p=>!p.thought).map(p=>p.text).join('');
      if(!text||text.length>32000||candidate.finishReason!=='STOP')throw Error();
      finish(200,{text});
    }catch{
      finish(502,{error:'Generation failed'});
    }
  });
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const server=createAssistantServer({key:process.env.GEMINI_API_KEY,model:process.env.GEMINI_MODEL});
  server.listen(8787,'127.0.0.1',()=>console.log('Open http://127.0.0.1:8787/ on this computer.'));
}
