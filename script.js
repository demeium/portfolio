(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement;

  /* theme toggle */
  var tb=document.getElementById('themebtn'),tl=document.getElementById('themelbl');
  function paintTheme(){
    var d=root.getAttribute('data-theme')==='dark';
    if(tl)tl.textContent=d?'Light':'Dark';
    if(tb)tb.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');
  }
  paintTheme();
  if(tb)tb.addEventListener('click',function(){
    var n=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',n);
    try{localStorage.setItem('theme',n)}catch(e){}
    paintTheme();
  });

  /* mobile menu */
  var b=document.getElementById('menubtn'),m=document.getElementById('menu');
  if(b&&m){b.addEventListener('click',function(){
    var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';
  });}

  /* back to top */
  var tt=document.getElementById('totop');
  if(tt){
    window.addEventListener('scroll',function(){tt.hidden=window.scrollY<600},{passive:true});
    tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
  }

  /* count up numbers when they scroll into view */
  var nums=document.querySelectorAll('[data-count]');
  if(nums.length&&!reduce&&'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(x){
      if(!x.isIntersecting)return;co.unobserve(x.target);
      var el=x.target,end=+el.getAttribute('data-count'),t0=performance.now();
      (function step(t){var k=Math.min((t-t0)/1200,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)})(t0);
    })},{threshold:.6});
    nums.forEach(function(n){co.observe(n)});
  }

  /* scroll progress */
  var prog=document.getElementById('prog');
  if(prog&&!reduce){
    var tick=false;
    function sp(){var h=root.scrollHeight-window.innerHeight;prog.style.transform='scaleX('+(h>0?Math.min(window.scrollY/h,1):0)+')';tick=false}
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(sp)}},{passive:true});
    sp();
  }

  /* reveal on scroll */
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});
    document.querySelectorAll('main section, .card, .rows>div, .stats, .talk2').forEach(function(el,i){
      if(el.closest('.hero'))return;
      if(el.getBoundingClientRect().top<window.innerHeight)return;
      el.classList.add('rv');
      var sib=Array.prototype.indexOf.call(el.parentNode.children,el);
      el.style.transitionDelay=Math.min(sib,4)*60+'ms';
      io.observe(el);
    });
  }

  /* project filter */
  var chips=document.querySelectorAll('.chips .chip');
  chips.forEach(function(c){c.addEventListener('click',function(){
    var f=c.getAttribute('data-filter');
    chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    document.querySelectorAll('section[data-area]').forEach(function(s){
      s.hidden=!(f==='all'||s.getAttribute('data-area')===f);
      s.classList.add('in');
    });
  })});

  /* copy buttons */
  var st=document.getElementById('status');
  document.querySelectorAll('.copybtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var v=btn.getAttribute('data-copy'),l=btn.getAttribute('data-label');
      function ok(){st.textContent='Copied the '+l+': '+v}
      function fail(){st.textContent='Could not copy. Select the '+l+' above and copy it by hand.'}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(ok,fail)}else{fail()}
    });
  });

})();
