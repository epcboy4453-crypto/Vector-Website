/* Nexora shared browser utilities — keep API backwards-compatible. */
(function(root,factory){
  "use strict";
  var api=factory(root);
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.NexoraShared=api;
})(typeof window!=="undefined"?window:null,function(root){
  "use strict";

  function escapeHtml(value){
    return String(value==null?"":value).replace(/[&<>'"]/g,function(char){
      return {"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char];
    });
  }

  function formatBytes(value,options){
    var opts=options&&typeof options==="object"?options:{};
    var bytes=Number(value);
    if(!Number.isFinite(bytes)||bytes<0)bytes=0;
    var kbDecimals=Number.isInteger(opts.kbDecimals)?Math.max(0,Math.min(6,opts.kbDecimals)):1;
    var mbDecimals=Number.isInteger(opts.mbDecimals)?Math.max(0,Math.min(6,opts.mbDecimals)):2;
    var gbDecimals=Number.isInteger(opts.gbDecimals)?Math.max(0,Math.min(6,opts.gbDecimals)):2;
    if(bytes<1024)return bytes+" B";
    if(bytes<1048576)return(bytes/1024).toFixed(kbDecimals)+" KB";
    if(bytes<1073741824)return(bytes/1048576).toFixed(mbDecimals)+" MB";
    return(bytes/1073741824).toFixed(gbDecimals)+" GB";
  }

  function copyText(value){
    var text=String(value==null?"":value);
    var scope=root||{};
    var nav=scope.navigator||(typeof navigator!=="undefined"?navigator:null);
    if(nav&&nav.clipboard&&scope.isSecureContext&&typeof nav.clipboard.writeText==="function"){
      return nav.clipboard.writeText(text);
    }
    var doc=scope.document||(typeof document!=="undefined"?document:null);
    if(!doc||!doc.body||typeof doc.createElement!=="function"){
      return Promise.reject(new Error("Clipboard tidak tersedia."));
    }
    var field=doc.createElement("textarea");
    field.value=text;
    field.setAttribute("readonly","");
    field.style.cssText="position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none";
    doc.body.appendChild(field);
    field.select();
    var copied=false;
    try{copied=Boolean(doc.execCommand&&doc.execCommand("copy"));}finally{field.remove();}
    return copied?Promise.resolve():Promise.reject(new Error("COPY_FAILED"));
  }

  function loadAndroidApkBanner(){
    if(!root||!root.document||!root.location)return;
    var doc=root.document;
    var ua=String(root.navigator&&root.navigator.userAgent||"");
    var path=String(root.location.pathname||"/").replace(/\/+$/,"")||"/";
    if(!/Android/i.test(ua)||/NEXORA-Android\//i.test(ua))return;
    if(path!=="/"&&path!=="/index.html")return;
    if(doc.getElementById("nxApkBannerLoader")||doc.getElementById("nxApkBanner"))return;
    var script=doc.createElement("script");
    script.id="nxApkBannerLoader";
    script.src="/assets/js/core/apk-banner.js?v=6.4.0-android-apk4";
    script.async=true;
    (doc.head||doc.documentElement).appendChild(script);
  }

  if(root&&root.document){
    if(root.document.readyState==="loading")root.document.addEventListener("DOMContentLoaded",loadAndroidApkBanner,{once:true});
    else loadAndroidApkBanner();
  }

  return Object.freeze({
    copyText:copyText,
    escapeHtml:escapeHtml,
    formatBytes:formatBytes
  });
});
