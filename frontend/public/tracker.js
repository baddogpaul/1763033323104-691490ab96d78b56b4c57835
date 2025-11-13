(function() {
  var API_URL = window.ANALYTICS_API_URL || "http://localhost:3000";
  var SCHOOL_ID = window.ANALYTICS_SCHOOL_ID;
  if (!SCHOOL_ID) {
    console.warn("Analytics: No school ID provided");
    return;
  }

  function getSessionId() {
    var sessionId = localStorage.getItem("analytics_session");
    if (!sessionId) {
      sessionId = "session_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
      localStorage.setItem("analytics_session", sessionId);
    }
    return sessionId;
  }

  function sendEvent(eventType, data) {
    var payload = {
      schoolId: SCHOOL_ID,
      eventType: eventType,
      sessionId: getSessionId(),
      path: window.location.pathname,
      referrer: document.referrer || null,
      ...data
    };

    navigator.sendBeacon(
      API_URL + "/analytics/collect",
      JSON.stringify(payload)
    );
  }

  sendEvent("pageview");

  var scrollDepth = 0;
  var scrollThresholds = [25, 50, 75, 100];
  window.addEventListener("scroll", function() {
    var scrollPercentage = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    scrollThresholds.forEach(function(threshold) {
      if (scrollPercentage >= threshold && scrollDepth < threshold) {
        scrollDepth = threshold;
        sendEvent("scroll", { value: threshold + "%" });
      }
    });
  });

  document.addEventListener("click", function(e) {
    var target = e.target;
    if (target.tagName === "A" || target.closest("a")) {
      var link = target.tagName === "A" ? target : target.closest("a");
      sendEvent("click", { 
        value: "link:" + (link.textContent || "").trim().substring(0, 50)
      });
    }

    if (target.tagName === "BUTTON" || target.closest("button")) {
      var button = target.tagName === "BUTTON" ? target : target.closest("button");
      sendEvent("click", { 
        value: "button:" + (button.textContent || "").trim().substring(0, 50)
      });
    }
  });

  var searchInputs = document.querySelectorAll('input[type="search"], input[name*="search"], input[placeholder*="search"]');
  searchInputs.forEach(function(input) {
    var debounceTimer;
    input.addEventListener("input", function(e) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function() {
        if (e.target.value.length >= 3) {
          sendEvent("search", { value: e.target.value });
        }
      }, 1000);
    });
  });

  window.addEventListener("beforeunload", function() {
    var timeSpent = Math.round((Date.now() - performance.timing.navigationStart) / 1000);
    sendEvent("session_end", { value: timeSpent + "s" });
  });
})();
