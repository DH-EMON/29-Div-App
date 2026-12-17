/* 29 Div — সেটিং: ফন্ট সাইজ, ফন্টের ধরন, ভাষা (সব পেজে প্রযোজ্য) */
(function(){
var D=document.documentElement;
function L(k){try{return localStorage.getItem(k)}catch(e){return null}}
var SC={s:.9,m:1,l:1.12,x:1.25},FF={sys:"",serif:'Georgia,"Noto Serif Bengali","Times New Roman",serif',mono:'ui-monospace,Menlo,Consolas,monospace'};
window.APPINFO={version:"1.0.0",build:"2026-12-17",dev:"DEVELOPED BY OCU EMON"};
window.LANG=L("div29-lang")==="en"?"en":"bn";
window.tt=function(b,e){return window.LANG==="en"?e:b};
window.applySettings=function(){
 D.style.zoom=SC[L("div29-fs")]||1;D.lang=window.LANG;
 var st=document.getElementById("div29-ff");
 if(!st){st=document.createElement("style");st.id="div29-ff";document.head.appendChild(st)}
 var f=FF[L("div29-ff")];st.textContent=f?"body,input,select,textarea,button{font-family:"+f+"!important}":"";
};
window.applySettings();
})();
