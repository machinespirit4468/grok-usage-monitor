(function() {
  var _origFetch = window.fetch;
  window.fetch = function() {
    var args = arguments;
    try {
      var url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
      var options = args[1];
      if (options && options.body && typeof options.body === 'string') {
        try {
          var body = JSON.parse(options.body);
          var modelName = body.modelName || body.model;
          if (modelName) {
            window.dispatchEvent(new CustomEvent('grok-usage-watch-model', { detail: { modelName: modelName, url: url } }));
          }
        } catch(e) {}
      }
    } catch(e) {}
    return _origFetch.apply(this, args);
  };
})();
