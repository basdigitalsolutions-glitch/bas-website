/* Anonymous visit counts for BAS only. No cookies, no visitor ID, nothing typed is sent.
   Skipped when the browser asks not to be tracked. */
(function(){
var API="https://salon-assistant-gje5.onrender.com/api/hit",n=navigator,done={};
if(!/(^|\.)basdigitalsolutions\.ca$/.test(location.hostname)||n.webdriver||n.doNotTrack==="1"||n.globalPrivacyControl)return;
function source(){
  var u=(new URLSearchParams(location.search).get("utm_source")||"").toLowerCase(),r="";
  if(/^(dm|email|instagram|facebook|google|referral|card)$/.test(u))return u;
  try{r=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
  if(!r)return"direct";if(r===location.hostname)return"internal";
  if(/google\./.test(r))return"google";if(/instagram/.test(r))return"instagram";if(/facebook|fb\./.test(r))return"facebook";return"other"
}
function hit(e){
  if(done[e])return;done[e]=1;
  var b=JSON.stringify({e:e,p:location.pathname,s:source()});
  try{fetch(API,{method:"POST",body:b,keepalive:true,credentials:"omit",headers:{"Content-Type":"text/plain"}}).catch(function(){})}catch(x){}
}
window.basCount=hit;hit("view");
document.addEventListener("click",function(ev){
  var t=ev.target.closest&&ev.target.closest(".ws-chip,.chip,.ob,a[href$='#request-trial']");if(!t)return;
  hit(t.tagName==="A"?"trial_click":"demo")
});
document.addEventListener("submit",function(ev){var f=ev.target;if(f.id==="try-form")hit("preview_start");else if(f.closest("#demo,.chat"))hit("demo")});
window.addEventListener("message",function(ev){
  if(ev.origin!=="https://tally.so")return;var d=ev.data;if(typeof d==="string"){try{d=JSON.parse(d)}catch(x){return}}
  if(d&&d.event==="Tally.FormSubmitted")hit("form_sent")
});
})();
