(function(){if(window.__prMix||!window.MutationObserver)return;window.__prMix=1;
/* «اطبع الأسئلة»: الخيار الذي يجمع كلاماً عربياً ومعادلة يُرتَّب من اليمين كما على الشاشة،
   وفي الأسئلة العربية الخيارات يقع الحرف يمين نصه، والخيار الذي لا يتسع له نصف الورقة يأخذ سطراً كاملاً. معالجة داخل الصفحة إلى أن يُصلَح /nav.js المشترك. */
var B=String.fromCharCode(92),P=B+'('+B+'displaystyle ';
var AR=new RegExp(B+B+'AR'+B+'{:?[^{}]*:?'+B+'}|'+B+B+'text'+B+'{[^{}]*['+B+'u0600-'+B+'u06ff][^{}]*'+B+'}','g');
var SP=new RegExp(B+B+'[;,!: ]|'+B+B+'q?quad|['+B+'s.,،؛]','g');
function screenRtl(){var d=document.createElement('div');d.className='opt';d.innerHTML='<span><span class="mix"></span></span>';
 d.style.cssText='position:absolute;visibility:hidden';document.body.appendChild(d);var r=getComputedStyle(d.querySelector('.mix')).direction==='rtl';document.body.removeChild(d);return r;}
var RTL=B+'RTL',DROP=new RegExp(B+B+B+'('+B+'s*'+B+B+'displaystyle'+B+'s*'+B+B+'RTL'+B+'s*'+B+B+B+')|'+B+B+'RTL(?![a-zA-Z])'+B+'s*','g');
/* قبل التحويل: النص ما زال معادلة واحدة؛ بعده: العربية في عناصر rtl والرياضيات خارجها */
var EQ=new RegExp('('+B+B+'AR'+B+'{[^{}]*'+B+'}('+B+'s|'+B+B+'[;,!: ]|'+B+B+'q?quad)*|displaystyle'+B+'s*)(=|'+B+B+'approx|'+B+B+'Rightarrow)');
function mixed(el){var t=el.textContent.replace(DROP,'').replace(/^\s+/,'');if(EQ.test(t))return false;
 if(t.indexOf(P)===0){var o=t.slice(P.length,-2).replace(/^\s+/,'');AR.lastIndex=0;
  if(AR.test(o)){AR.lastIndex=0;return o.indexOf(B+'{')<0&&o.replace(AR,'').replace(SP,'')!=='';}}
 var c=el.cloneNode(true),a=c.querySelectorAll('span[dir="rtl"]');
 if(!a.length||c.querySelector('span[dir="ltr"]'))return false;
 for(var i=0;i<a.length;i++)a[i].parentNode.removeChild(a[i]);
 return c.textContent.replace(DROP,'').replace(SP,'')!=='';}
function strip(el){var w=document.createTreeWalker(el,4),n,a=[];while((n=w.nextNode()))a.push(n);
 a.forEach(function(x){var v=x.nodeValue.replace(DROP,'');if(v!==x.nodeValue)x.nodeValue=v;});}
function ltr(e){e.setAttribute('dir','ltr');e.style.unicodeBidi='isolate';}
function order(box){var page=screenRtl(),s=box.querySelectorAll('.tp-o > div > span');
 for(var i=0;i<s.length;i++){var marked=s[i].textContent.indexOf(RTL)>-1;if(marked)strip(s[i]);
  var t=s[i].textContent.replace(DROP,'');
  if(!marked&&s[i].parentNode.getAttribute('dir')!=='rtl'&&t.indexOf(B+'(')>-1&&(EQ.test(t)||t.indexOf(B+'{')>-1)){ltr(s[i]);continue;}
  if((marked||page)&&mixed(s[i])){s[i].setAttribute('dir','rtl');s[i].style.unicodeBidi='isolate';}}
 mirror(box);}
/* في خيارات السؤال عربية: الشبكة من اليمين (A يميناً كما على الشاشة) والحرف يمين نصه */
function mirror(box){var os=box.querySelectorAll('.tp-o'),H=new RegExp('['+B+'u0621-'+B+'u064a]');
 for(var i=0;i<os.length;i++){var c=[].slice.call(os[i].children);
  if(!c.some(function(d){var s=d.querySelector('span');return s&&H.test(s.textContent);}))continue;
  os[i].style.direction='rtl';os[i].setAttribute('data-mxr','1');
  c.forEach(function(d){d.style.direction='rtl';var m=d.querySelector('span');if(m&&!m.getAttribute('dir')&&!H.test(m.textContent))ltr(m);var b=d.querySelector('b');if(b){b.setAttribute('dir','ltr');b.style.unicodeBidi='isolate';b.style.textAlign='right';}});}}
var st=document.createElement('style');
st.textContent='#tmn-print div.tp-o{row-gap:10px}#tmn-print div.tp-o.mx1{grid-template-columns:minmax(0,1fr)}';
document.head.appendChild(st);
function wide(d){var r=d.getBoundingClientRect(),e=d.querySelectorAll('mjx-container');
 for(var i=0;i<e.length;i++){var x=e[i].getBoundingClientRect();if(x.width&&(x.right>r.right+1||x.left<r.left-1))return true;}return false;}
/* خيار مخلوط لا يتسع له سطر واحد في العمود يأخذ سطراً كاملاً حتى لا يلتصق بحرف الخيار المجاور */
function wraps(d){var s=d.querySelector('b+span');if(!s||s.parentNode!==d||!(s.getAttribute('dir')==='rtl'||d.parentNode.getAttribute('data-mxr')))return false;var k=s.style.whiteSpace;s.style.whiteSpace='nowrap';
 var r=d.getBoundingClientRect(),x=s.getBoundingClientRect(),w=x.right>r.right+1||x.left<r.left-1||s.scrollWidth>s.clientWidth+1;s.style.whiteSpace=k;return w;}
function fit(){var b=document.getElementById('tmn-print');if(!b||!b.firstChild)return;var keep=b.style.cssText;
 b.style.cssText='display:block!important;visibility:hidden;position:absolute;left:0;top:0;width:680px';
 try{var os=b.querySelectorAll('.tp-o');for(var i=0;i<os.length;i++){os[i].classList.remove('mx1');
  if([].some.call(os[i].children,function(d){return wide(d)||wraps(d);}))os[i].classList.add('mx1');}}catch(x){}
 b.style.cssText=keep;}
window.addEventListener('beforeprint',fit);
var mo=new MutationObserver(function(){var b=document.getElementById('tmn-print');if(b&&b.firstChild){mo.disconnect();order(b);}});
mo.observe(document.body,{childList:true,subtree:false});
})();
