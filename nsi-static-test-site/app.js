(function(){
  var cfg = window.NSI_ANALYTICS_CONFIG || {};
  if (cfg.siteId && cfg.siteId !== 'NSI_REPLACE_ME' && cfg.trackerUrl) {
    var s = document.createElement('script');
    s.async = true;
    s.src = cfg.trackerUrl;
    s.setAttribute('data-site-id', cfg.siteId);
    document.head.appendChild(s);
  } else {
    console.warn('NSI Analytics: edit config.js with real siteId and trackerUrl.');
  }
  window.trackDemoEvent = function(name, data){
    if (window.nsi && typeof window.nsi.track === 'function') window.nsi.track(name, data || {});
    else console.log('NSI demo event:', name, data || {});
  };
})();
