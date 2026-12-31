/* Request form (hosted by Tally). Sets the form up for the page it sits on:
   which service, demo or free trial, and a visible email link if it never loads. */
(function(){
var box=document.getElementById("bas-form");if(!box)return;
var fr=box.getAttribute("data-lang")==="fr",ask=box.getAttribute("data-ask")!=="0",frame=null,help=document.getElementById("bas-form-help");
var TYPES=fr?{demo:"Une démo personnalisée",trial:"Commencer l’essai gratuit de 30 jours"}:{demo:"A personalized demo",trial:"Start the 30-day free trial"};
var ORIGIN="https://tally.so",current=null,loaded=false,sent=false,near=false,timer;
function height(){ /* Tally's own script resizes the form; if it is blocked, use a tall fixed frame */
  var s=document.createElement("script");s.src=ORIGIN+"/widgets/embed.js";s.async=true;
  s.onload=draw;s.onerror=draw;document.head.appendChild(s)}
function draw(){
  if(sent||!current)return;loaded=false;
  var q=new URLSearchParams({alignLeft:"1",hideTitle:"1",transparentBackground:"1",dynamicHeight:"1",service:box.getAttribute("data-service"),page:location.pathname,ask:ask?"1":"0"});
  if(ask)q.set("type",TYPES[current]);
  var url=ORIGIN+"/embed/"+box.getAttribute("data-form")+"?"+q.toString().replace(/\+/g,"%20");
  if(frame)frame.remove();
  frame=document.createElement("iframe");frame.title=box.getAttribute("data-title");frame.width="100%";frame.height="860";frame.style.cssText="border:0;margin:0;display:block";
  box.appendChild(frame);
  if(window.Tally&&window.Tally.loadEmbeds){frame.setAttribute("data-tally-src",url);window.Tally.loadEmbeds()}else frame.src=url;
  clearTimeout(timer);timer=setTimeout(function(){if(!loaded&&help)help.classList.add("show")},12000);
}
function load(kind){if(sent||kind===current)return;current=kind;if(near)draw()}
function kindFrom(h){return h==="#request-trial"?"trial":"demo"}
window.addEventListener("message",function(e){
  if(e.origin!==ORIGIN||!frame||e.source!==frame.contentWindow)return;
  var d=e.data;if(typeof d==="string"){try{d=JSON.parse(d)}catch(x){return}}
  if(!d||!d.event)return;
  if(d.event==="Tally.FormLoaded"){loaded=true;clearTimeout(timer);if(help)help.classList.remove("show")}
  if(d.event==="Tally.FormSubmitted"){sent=true;setTimeout(function(){window.scrollTo({top:Math.max(0,box.getBoundingClientRect().top+window.pageYOffset-120),behavior:"auto"})},500)}
});
if(ask){
  document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href="#request-trial"],a[href="#personalized-demo"]');if(a)load(kindFrom(a.getAttribute("href")))});
  window.addEventListener("hashchange",function(){if(location.hash==="#request-trial")load("trial")});
}
load(kindFrom(location.hash));
function start(){if(near)return;near=true;height()}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es.some(function(x){return x.isIntersecting})){io.disconnect();start()}},{rootMargin:"900px"});io.observe(box)}else start();
})();
