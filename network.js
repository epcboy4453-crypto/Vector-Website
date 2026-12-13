(function(){
  "use strict";
  if(window.NexoraFetch) return;
  var nativeFetch=window.fetch.bind(window);
  function jsonBody(init){
    if(!init||typeof init.body!=="string")return {};
    try{var parsed=JSON.parse(init.body);return parsed&&typeof parsed==="object"?parsed:{};}catch(_){return {};}
  }
  function secureDescriptor(input,init){
    var method=String(init&&init.method||"GET").toUpperCase(),raw=typeof input==="string"?input:(input&&input.url)||"",url;
    try{url=new URL(raw,location.href);}catch(_){return null;}
    if(url.origin!==location.origin)return null;
    var path=url.pathname,body=jsonBody(init),tool="",action="";
    if(path==="/api/execution-token")return null;
    if(path==="/api/sitegrabber"){
      var sg=String(url.searchParams.get("action")||"health").toLowerCase();
      if(method==="GET"&&sg==="health")return null;
      tool="getcode";
      action=sg==="capture"?"sitegrabber-capture":sg==="cancel"?"sitegrabber-cancel":(sg==="download"||sg==="report-download")?"sitegrabber-download":"sitegrabber-read";
    }else if(path==="/api/svg-animation-alight"){
      if(method!=="POST")return null;tool="svganimation";action="convert";
    }else if(path==="/api/svg-alight"){
      if(method!=="POST")return null;tool="svgalight";action="convert";
    }else if(path==="/api/ocr-intelligence"){
      if(method!=="POST")return null;tool="ocrintel";action="analyze";
    }else if(path==="/api/audit"&&String(url.searchParams.get("mode")||"").toLowerCase()==="remove-background"){
      if(method!=="POST")return null;tool="removebg";action="remove";
    }else if(path==="/api/audit"&&String(url.searchParams.get("mode")||"").toLowerCase()==="image-vectorizer"){
      if(method!=="POST")return null;tool="imagevectorizer";action="trace";
    }else if(path==="/api/ai/provider"){
      if(method!=="POST")return null;tool="multiai";action="generate";
    }else if(path==="/api/ai/chat"){
      if(method!=="POST")return null;tool="nexoraai";action="chat";
    }else if(path==="/api/document-ai"){
      if(method!=="POST")return null;tool="documentai";action=String(body.action||"analyze").toLowerCase()==="ask"?"ask":"analyze";
    }else if(path==="/api/tools/hd4"){
      tool="enhancer";action="enhance";
    }else if(path==="/api/web-intelligence"){
      if(method!=="POST")return null;tool="webintel";action="analyze";
    }else return null;
    return tool&&action?{tool:tool,action:action}:null;
  }
  async function issueExecutionToken(tool,action,signal){
    var response=await nativeFetch("/api/execution-token",{
      method:"POST",credentials:"same-origin",cache:"no-store",signal:signal,
      headers:{"Accept":"application/json","Content-Type":"application/json"},
      body:JSON.stringify({tool:tool,action:action})
    });
    var data=await response.json().catch(function(){return {};});
    if(!response.ok||!data.token){var error=new Error(data.message||data.error||("HTTP "+response.status));error.status=response.status;error.code=data.error||"EXECUTION_TOKEN_FAILED";throw error;}
    return data.token;
  }
  async function secureUrl(url,tool,action){
    var token=await issueExecutionToken(tool,action),parsed=new URL(url,location.href);
    if(parsed.origin!==location.origin)throw new Error("Secure download URL harus same-origin.");
    parsed.searchParams.set("nx_execution",token);
    return parsed.pathname+parsed.search+parsed.hash;
  }
  function delay(ms){return new Promise(function(resolve){setTimeout(resolve,ms);});}
  function methodOf(init){return String(init&&init.method||"GET").toUpperCase();}
  function timeoutOf(init){
    var explicit=Number(init&&init.nexoraTimeoutMs);
    if(Number.isFinite(explicit)&&explicit>0)return Math.min(explicit,180000);
    return init&&typeof FormData!=="undefined"&&init.body instanceof FormData?150000:18000;
  }
  function dispatch(kind,detail){try{document.dispatchEvent(new CustomEvent(kind,{detail:detail}));}catch(_){ }}
  async function request(input,init){
    init=Object.assign({},init||{});
    var silentNetworkError=Boolean(init.nexoraSilentNetworkError);
    delete init.nexoraTimeoutMs;
    delete init.nexoraRetries;
    delete init.nexoraSilentNetworkError;
    var method=methodOf(init);
    var retries=Number.isFinite(Number(arguments[1]&&arguments[1].nexoraRetries))?Math.max(0,Math.min(2,Number(arguments[1].nexoraRetries))):(method==="GET"||method==="HEAD"?1:0);
    var timeout=timeoutOf(arguments[1]||{});
    var url=typeof input==="string"?input:(input&&input.url)||"";
    var lastError=null;
    for(var attempt=0;attempt<=retries;attempt++){
      var controller=new AbortController();
      var externalSignal=init.signal;
      var onAbort=function(){controller.abort();};
      if(externalSignal){if(externalSignal.aborted)controller.abort();else externalSignal.addEventListener("abort",onAbort,{once:true});}
      var timer=setTimeout(function(){controller.abort();},timeout);
      try{
        var requestInit=Object.assign({},init,{signal:controller.signal});
        var descriptor=secureDescriptor(input,requestInit);
        if(descriptor){
          var executionToken=await issueExecutionToken(descriptor.tool,descriptor.action,controller.signal);
          requestInit.headers=Object.assign({},requestInit.headers||{},{"X-Nexora-Execution":executionToken});
        }
        var response=await nativeFetch(input,requestInit);
        clearTimeout(timer);
        if(externalSignal)externalSignal.removeEventListener("abort",onAbort);
        if((response.status===429||response.status>=500)&&attempt<retries){try{await response.body?.cancel();}catch(_){ }await delay(350*(attempt+1));continue;}
        if(response.status>=500&&!silentNetworkError)dispatch("nexora:network-error",{url:url,method:method,status:response.status,reason:"HTTP_"+response.status});
        return response;
      }catch(error){
        clearTimeout(timer);
        if(externalSignal)externalSignal.removeEventListener("abort",onAbort);
        lastError=error;
        if(externalSignal&&externalSignal.aborted)throw error;
        if(attempt<retries){await delay(350*(attempt+1));continue;}
      }
    }
    var timeoutError=lastError&&lastError.name==="AbortError";
    if(!silentNetworkError)dispatch("nexora:network-error",{url:url,method:method,status:null,reason:timeoutError?"TIMEOUT":"NETWORK_ERROR",message:lastError&&lastError.message||"Request gagal"});
    if(timeoutError){var error=new Error("Permintaan melewati batas waktu. Periksa koneksi atau coba lagi.");error.code="REQUEST_TIMEOUT";throw error;}
    throw lastError||new Error("Permintaan jaringan gagal.");
  }
  window.NexoraFetch=request;
  window.NexoraSecureFetch=request;
  window.NexoraSecureFetch.issue=issueExecutionToken;
  window.NexoraSecureFetch.secureUrl=secureUrl;
  window.NexoraExecutionToken=issueExecutionToken;
  window.NexoraSecureUrl=secureUrl;
  window.NexoraFetchJson=async function(input,init){
    var response=await request(input,init),text="",data={};
    try{text=await response.text();}catch(_){text="";}
    if(text){try{data=JSON.parse(text);}catch(_){var parseError=new Error(response.ok?"Server mengembalikan respons non-JSON.":("HTTP "+response.status));parseError.status=response.status;parseError.code="INVALID_JSON_RESPONSE";throw parseError;}}
    if(!response.ok){var error=new Error(data.message||data.error||("HTTP "+response.status));error.status=response.status;error.code=data.error||("HTTP_"+response.status);error.payload=data;throw error;}
    return data;
  };
})();
