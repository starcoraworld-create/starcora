/* Homepage welcome row: bar and arrows, and the video (starts muted once the page has loaded; tap for sound). */
(function(){
  var c=document.querySelector('.car');if(!c)return;
  var sl=[].slice.call(c.querySelectorAll('.slide')),th=document.querySelector('.trk i'),pv=document.querySelector('.pick .pv'),nx=document.querySelector('.pick .nx');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function wide(){return innerWidth>=900}
  function pad(){return parseFloat(getComputedStyle(c).paddingLeft)||0}
  function cur(){var b=0,d=1e9;sl.forEach(function(x,i){var k=wide()?Math.abs(x.offsetLeft-pad()-c.scrollLeft):Math.abs(x.offsetLeft+x.offsetWidth/2-c.scrollLeft-c.clientWidth/2);if(k<d){d=k;b=i}});return b}
  function up(){var max=c.scrollWidth-c.clientWidth,f=max>0?c.scrollLeft/max:0,fr=Math.min(1,c.clientWidth/c.scrollWidth);th.style.width=(fr*100)+'%';th.style.left=(f*(100-fr*100))+'%';pv.disabled=c.scrollLeft<4;nx.disabled=c.scrollLeft>max-4}
  function go(i){i=Math.max(0,Math.min(sl.length-1,i));c.scrollTo({left:wide()?sl[i].offsetLeft-pad():sl[i].offsetLeft+sl[i].offsetWidth/2-c.clientWidth/2,behavior:reduce?'auto':'smooth'})}
  c.addEventListener('scroll',up,{passive:true});pv.addEventListener('click',function(){go(cur()-1)});nx.addEventListener('click',function(){go(cur()+1)});
  c.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
  addEventListener('resize',up);up();
  var btn=document.querySelector('.vid2'),v=btn&&btn.querySelector('video');if(!v)return;
  function load(){if(!v.src){v.src=v.dataset.src}}
  if(!reduce){addEventListener('load',function(){setTimeout(function(){load();var p=v.play();if(p&&p.catch)p.catch(function(){})},600)})}
  btn.addEventListener('click',function(){load();if(btn.classList.contains('on')){if(v.paused){v.play()}else{v.pause()}return}v.muted=false;v.loop=false;v.currentTime=0;btn.classList.add('on');btn.setAttribute('aria-label','Pause or play the video');var p=v.play();if(p&&p.catch)p.catch(function(){})});
  v.addEventListener('ended',function(){btn.classList.remove('on');v.muted=true;v.loop=true;btn.setAttribute('aria-label','Play the Starcora storybooks video with sound');if(!reduce){v.play()}});
})();
