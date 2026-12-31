/* Optional Google Analytics. No Google tag requests before opt-in or on preview hosts. */
(function () {
  'use strict';
  var key = 'ecopower.analytics.v1';
  var production = ['ecopowersol.com','www.ecopowersol.com'].indexOf(location.hostname) !== -1;
  var allowed = false, loaded = false, banner, previousFocus;
  function read() { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function write(value) { try { localStorage.setItem(key,value); } catch (_) {} }
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    if (!production || !allowed || loaded) return;
    window.dataLayer = window.dataLayer || [];
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    var script=document.createElement('script');
    script.async=true; script.src='https://www.googletagmanager.com/gtm.js?id=GTM-WW77GF7D';
    document.head.appendChild(script); loaded=true;
  }
  function clearCookies() {
    document.cookie.split(';').forEach(function(pair){
      var name=pair.split('=')[0].trim();
      if (!/^(_ga($|_)|_gid$|_gat($|_)|_gcl_)/.test(name)) return;
      ['', '; domain=ecopowersol.com','; domain=.ecopowersol.com'].forEach(function(domain){
        document.cookie=name+'=; Max-Age=0; path=/'+domain;
      });
    });
  }
  function choose(value) {
    allowed=value==='accepted'; write(value);
    if (banner) banner.hidden=true;
    if(previousFocus && previousFocus.isConnected) previousFocus.focus();
    if(allowed) start();
    else {
      if(loaded) {
        window['ga-disable-G-883Z8F41SQ']=true;
        gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
        clearCookies(); location.reload();
      } else clearCookies();
    }
  }
  function show(focus) {
    if (!banner) return;
    previousFocus=focus?document.activeElement:null;
    banner.hidden=false;
    if(focus) banner.querySelector('button').focus();
  }
  window.EcoPowerAnalytics={track:function(name){
    if (!allowed || ['generate_lead','request_service_click','phone_click','email_click'].indexOf(name)===-1) return;
    if (production && loaded) window.dataLayer.push({event:name});
    else if(!production) document.dispatchEvent(new CustomEvent('ecopower:analytics-test',{detail:{event:name}}));
  }};
  function ready() {
    var css=document.createElement('link'); css.rel='stylesheet';css.href='/assets/css/consent.css'; document.head.appendChild(css);
    banner=document.createElement('section'); banner.className='ep-consent'; banner.hidden=true;
    banner.setAttribute('aria-label','Analytics cookie preferences');banner.setAttribute('role','region');
    banner.innerHTML='<div class="ep-consent-copy"><h2>Your privacy choices</h2><p>We use optional Google Analytics cookies to understand website traffic and improve our services. You can accept or reject analytics without affecting your ability to request service. Advertising tracking is disabled.</p></div><div class="ep-consent-actions"><button type="button" data-ep-consent="rejected">Reject Analytics</button><button type="button" data-ep-consent="accepted">Accept Analytics</button></div>';
    document.body.appendChild(banner);
    banner.addEventListener('click',function(e){var b=e.target.closest('[data-ep-consent]');if(b)choose(b.dataset.epConsent);});
    document.addEventListener('click',function(e){
      if(!e.target.closest)return;
      var pref=e.target.closest('[data-cookie-preferences]');
      if(pref){e.preventDefault();show(true);return;}
      var a=e.target.closest('a[href],button.open-contact');
      if(!a)return;
      var href=a.getAttribute('href')||'';
      if(a.classList.contains('open-contact'))window.EcoPowerAnalytics.track('request_service_click');
      else if(/^tel:/i.test(href))window.EcoPowerAnalytics.track('phone_click');
      else if(/^mailto:/i.test(href))window.EcoPowerAnalytics.track('email_click');
    });
    var saved=read();allowed=saved==='accepted';
    if(allowed)start();else if(saved!=='rejected')show(false);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
}());
