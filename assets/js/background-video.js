/* Decorative hero videos: load only when motion is allowed; provide a pause control. */
(function(){
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.ep-video-hero').forEach(function(hero){
    var video=hero.querySelector('video[data-src]');
    var button=hero.querySelector('.ep-video-toggle');
    if(!video||!button)return;
    var manualPause=false;
    function update(){button.textContent=video.paused?'Play background':'Pause background';button.setAttribute('aria-label',button.textContent+' animation');}
    function start(){if(motion.matches)return;if(!video.getAttribute('src'))video.src=video.dataset.src;video.muted=true;var promise=video.play();if(promise)promise.catch(update);update();}
    function stop(){video.pause();update();}
    function sync(){if(motion.matches){stop();video.removeAttribute('src');video.load();button.hidden=true;}else{button.hidden=false;if(!manualPause&&!document.hidden)start();}}
    button.addEventListener('click',function(){if(video.paused){manualPause=false;start();}else{manualPause=true;stop();}});
    video.addEventListener('play',update);video.addEventListener('pause',update);video.addEventListener('error',function(){button.hidden=true;});
    document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(!manualPause&&!motion.matches)start();});
    if(motion.addEventListener)motion.addEventListener('change',sync);else if(motion.addListener)motion.addListener(sync);
    sync();
  });
}());
