(function(){document.querySelectorAll(".evo").forEach(function(e){var t=e.querySelector(".evo-track"),it=t.querySelectorAll(".evo-item"),n=it.length,r=e.querySelector(".evo-range"),c=e.querySelector(".evo-n"),p=e.querySelector(".evo-prev"),x=e.querySelector(".evo-next"),cur=0;
function idx(){var m=t.scrollLeft+t.clientWidth/2,b=0,d=1e9;it.forEach(function(el,i){var k=Math.abs(el.offsetLeft+el.offsetWidth/2-m);if(k<d){d=k;b=i}});return b}
function go(i){i=Math.max(0,Math.min(n-1,i));cur=i;var el=it[i];t.scrollTo({left:el.offsetLeft-(t.clientWidth-el.offsetWidth)/2,behavior:"smooth"})}
function up(){cur=idx();if(r)r.value=cur;if(c)c.textContent=(cur+1)+" / "+n;it.forEach(function(el,i){el.classList.toggle("on",i===cur)});if(p)p.disabled=cur===0;if(x)x.disabled=cur===n-1}
if(r){r.max=n-1;r.addEventListener("input",function(){go(+r.value)})}
p&&p.addEventListener("click",function(){go(cur-1)});x&&x.addEventListener("click",function(){go(cur+1)});
var tm;t.addEventListener("scroll",function(){clearTimeout(tm);tm=setTimeout(up,60)},{passive:true});
t.addEventListener("keydown",function(ev){if(ev.key==="ArrowRight"){ev.preventDefault();go(cur+1)}if(ev.key==="ArrowLeft"){ev.preventDefault();go(cur-1)}});
up()})})();
