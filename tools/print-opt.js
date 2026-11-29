(function(){if(window.__prOpt||!window.MutationObserver)return;window.__prOpt=1;
/* «اطبع الأسئلة»: خيارات النص الإنجليزي والتعابير المخلوطة تُطبع من اليسار بلا التصاق ولا عكس،
   وخيار الرياضيات الذي فيه علامة «أصغر من» يُنضَّد بدل طباعته رموزاً. معالجة داخل الصفحة إلى أن يُصلَح /nav.js المشترك. */
var B=String.fromCharCode(92),P=B+'('+B+'displaystyle ',S=B+')';
function ar(t){return /[\u0600-\u06ff]/.test(t);}
function fix(box){
 var d=box.querySelectorAll('.tp-o > div');
 for(var i=0;i<d.length;i++){var s=d[i].querySelector('span');if(!s)continue;var t=s.textContent,rtl=d[i].getAttribute('dir')==='rtl';
  if(rtl&&!s.firstElementChild&&t.indexOf('<')>=0&&t.indexOf('\\')>=0&&t.indexOf(P.slice(0,2))<0){s.textContent=P+t+S;ltr(d[i]);continue;}
  if(ar(t))continue;
  if(t.indexOf(P)===0&&t.slice(-S.length)===S){
   var o=t.slice(P.length,-S.length);
   if(o.indexOf('\\')<0&&/[A-Za-z]{2,}\s+[A-Za-z]{2,}|^\s*[A-Za-z]{3,}\.?\s*$/.test(o))s.textContent=o;
  }else if(rtl)ltr(d[i]);
 }
}
function ltr(e){e.removeAttribute('dir');e.style.textAlign='';}
var mo=new MutationObserver(function(){var b=document.getElementById('tmn-print');if(b&&b.firstChild){mo.disconnect();fix(b);}});
mo.observe(document.body,{childList:true,subtree:false});
})();
