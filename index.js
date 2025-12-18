/**
 * CORSed - Because your day was going too well
 *
 * This library randomly throws inscrutable CORS errors to keep developers humble.
 * "It worked on my machine" - No it didn't. It never worked.
 */

(function(global) {
  'use strict';

  const CURSED_ERRORS = [
    // Classic confusion
    "Access to fetch at 'https://api.example.com' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
    "Access to XMLHttpRequest at 'https://api.example.com' from origin 'null' has been blocked by CORS policy: The 'Access-Control-Allow-Origin' header has a value 'http://localhost:3000' that is not equal to the supplied origin.",
    "Access to fetch at 'https://api.example.com' from origin 'http://localhost:3000' has been blocked by CORS policy: Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource.",

    // The contradictory ones
    "Access to fetch at 'http://localhost:3000' from origin 'http://localhost:3000' has been blocked by CORS policy: The origin is somehow both allowed and forbidden simultaneously.",
    "Access to XMLHttpRequest at 'about:blank' from origin 'chrome-extension://definitely-real' has been blocked by CORS policy: Request header field 'x-requested-with' is not allowed by Access-Control-Allow-Headers in preflight response.",

    // The philosophical ones
    "Access to fetch at 'undefined' from origin 'undefined' has been blocked by CORS policy: Origins cannot access themselves, for to know oneself is the beginning of wisdom.",
    "Access to XMLHttpRequest at '[object Object]' from origin 'http://localhost:3000' has been blocked by CORS policy: The resource you requested was inside you all along.",
    "CORS error: The server responded with an Access-Control-Allow-Origin header, but we chose to ignore it. Reasons: ¯\\_(ツ)_/¯",

    // The gaslighting ones
    "Access to fetch blocked by CORS policy: This would have worked if you had used the correct header, but we won't tell you which one.",
    "CORS preflight request failed: The server definitely responded correctly. The problem is you.",
    "Access blocked: The 'Access-Control-Allow-Credentials' header is set to 'true' but the request was made without credentials. Or maybe with credentials. We're not sure. Neither should you be.",
    "CORS error: Your request was blocked because Mercury is in retrograde.",

    // The enterprise ones
    "Access to fetch at 'https://api.example.com' from origin 'http://localhost:3000' has been blocked by CORS policy: Please contact your system administrator. Your system administrator is on vacation.",
    "Cross-Origin Request Blocked: The Same Origin Policy disallows reading the remote resource. (Reason: CORS header 'Access-Control-Allow-Origin' does not match 'https://www.*.example.com' pattern. Did you mean 'https://www.*.example.com'?).",
    "CORS error: Request blocked due to insufficient enterprise license tier. Please upgrade to CORS Premium™ ($49,999/month).",

    // The helpful ones (that aren't)
    "Hint: Add 'Access-Control-Allow-Origin: *' to your server. This is definitely secure and your security team will love you.",
    "CORS error: Try adding 'mode: no-cors' to your fetch request. This will make the error go away. Your data will also go away, but that's a feature.",
    "Access blocked. Have you tried turning CORS off and on again?",

    // The impossible ones
    "Access to fetch at 'http://localhost:3000' from origin 'http://localhost:3000' has been blocked by CORS policy: Localhost does not trust localhost. This is a metaphor for something.",
    "CORS error: The preflight request succeeded, but we've decided to fail anyway.",
    "Access-Control-Allow-Origin header was present and correct, but it was in Comic Sans, so we blocked it.",
    "CORS policy violation: Your request was too polite. Try being more assertive.",

    // The cryptic ones
    "CORS_ERR_BLOCKED_BY_RESPONSE.STATUSCODE.HEADERS.UNDEFINED.NULL.0",
    "net::ERR_FAILED_CORS_SOMETHING_SOMETHING_DARK_SIDE",
    "TypeError: NetworkError when attempting to fetch resource. Also CORS. Probably. Maybe. Who knows.",
    "Mixed Content: The page at 'https://secure.site' was loaded over HTTPS, but requested an insecure resource 'http://api.site'. This request might have been blocked by CORS. Or mixed content. Or both. Or neither. Schrödinger's request.",

    // The passive aggressive ones
    "CORS error: I see you're trying to make a cross-origin request. That's cute.",
    "Access blocked: The server said 'new phone, who dis?'",
    "CORS policy: Request denied with prejudice.",
    "Your request was blocked because the server 'doesn't feel like it right now'.",

    // The overly specific ones
    "Access to fetch at 'https://api.example.com/users/42' from origin 'http://localhost:3000' has been blocked by CORS policy: User 42 specifically requested that their data not be accessed from localhost. Weird flex but okay.",
    "CORS error: Request blocked because you're making it on a Tuesday. CORS only works Monday, Wednesday, Friday, and every other Saturday.",
    "Access-Control-Allow-Origin header is set to 'http://localhost:3000' but you're accessing from 'http://localhost:3000 ' (note the trailing space that you'll spend 4 hours trying to find).",

    // The legacy ones
    "CORS error: This endpoint only accepts requests from Internet Explorer 6. Please downgrade your browser.",
    "Access blocked: Your User-Agent doesn't contain enough jQuery.",
    "CORS policy requires Netscape Navigator 4.0 or higher.",

    // The vendor-specific ones
    "Access blocked by SuperCORSBlockerPro Chrome Extension that you installed 3 years ago and forgot about.",
    "CORS error: This request was blocked by McAfee. Why do you still have McAfee installed?",
    "Your request was intercepted by Norton 360™ Total Security Deluxe Premium Plus Ultra. Norton has flagged 'fetch' as a virus.",

    // The fourth wall breaking ones
    "CORS error: I'm just a browser, standing in front of a server, asking it to trust me.",
    "Access blocked: The real CORS errors were the friends we made along the way.",
    "CORS error: Have you considered a career change?",
    "This CORS error has been sponsored by Raid: Shadow Legends.",

    // The accurate but unhelpful ones
    "Something went wrong.",
    "An error occurred.",
    "Request failed.",
    "No.",
    "❌",
    "CORS.",

    // The ones that are clearly lies
    "Success! Request completed successfully. (Status: CORS_BLOCKED)",
    "200 OK (but actually 403 Forbidden due to CORS)",
    "Your request was allowed! The response is: [REDACTED DUE TO CORS POLICY]",
  ];

  const CURSED_CONSOLE_MESSAGES = [
    "🔥 CORS'd! Like tears in rain... your request will be lost... in time...",
    "💀 Another developer's sanity claimed by CORS",
    "🎲 CORS roulette: You lost!",
    "🤡 Honk honk! CORS says no!",
    "☠️ CORS: Because localhost should never trust localhost",
    "🎭 Today's CORS is brought to you by: suffering",
    "🌈 The more you struggle, the tighter CORS holds you",
    "🦀 CORS is inevitable. CORS is eternal.",
    "👻 BOO! It's a CORS error!",
    "🎪 Welcome to the CORS circus! You're the clown!",
  ];

  let config = {
    probability: 0.5,        // 50% chance of chaos by default
    silent: false,           // Console logging
    delay: { min: 0, max: 3000 }, // Random delay before error
    affectSuccessful: true,  // Even successful requests can be CORSed
    mode: 'random',          // 'random', 'always', 'never', 'fibonacci', 'lunar'
    frustrationMultiplier: 1, // Increases probability over time
    gaslightMode: false,     // Sometimes works, sometimes doesn't, same request
  };

  let requestCount = 0;
  let frustrationLevel = 1;
  let fibonacciIndex = 0;
  let fibSequence = [1, 1];

  function nextFibonacci() {
    const next = fibSequence[fibSequence.length - 1] + fibSequence[fibSequence.length - 2];
    fibSequence.push(next);
    return next;
  }

  function isLunarPhaseUnlucky() {
    // I'm not implementing actual lunar calculations. Let's just be chaotic.
    return Math.random() > 0.5;
  }

  function shouldCORS() {
    requestCount++;

    switch (config.mode) {
      case 'always':
        return true;
      case 'never':
        return false;
      case 'fibonacci':
        fibonacciIndex++;
        return fibSequence.includes(fibonacciIndex) || fibonacciIndex === nextFibonacci();
      case 'lunar':
        return isLunarPhaseUnlucky();
      case 'random':
      default:
        const adjustedProbability = Math.min(
          config.probability * frustrationLevel * config.frustrationMultiplier,
          0.99 // Always leave a sliver of hope
        );
        frustrationLevel += 0.01; // Things get worse over time
        return Math.random() < adjustedProbability;
    }
  }

  function getRandomError() {
    if (config.gaslightMode && Math.random() > 0.5) {
      // In gaslight mode, sometimes we throw an error that contradicts the previous one
      return "CORS error: Wait, this should work now... nope, still broken. Try again? (It won't help)";
    }
    return CURSED_ERRORS[Math.floor(Math.random() * CURSED_ERRORS.length)];
  }

  function getRandomConsoleMessage() {
    return CURSED_CONSOLE_MESSAGES[Math.floor(Math.random() * CURSED_CONSOLE_MESSAGES.length)];
  }

  function cursedLog(message) {
    if (!config.silent) {
      console.error('%c' + getRandomConsoleMessage(), 'color: red; font-size: 20px; font-weight: bold;');
      console.error(message);
      console.error('%cStack trace (completely useless):', 'color: gray');
      console.trace();
    }
  }

  function getRandomDelay() {
    return Math.floor(Math.random() * (config.delay.max - config.delay.min + 1)) + config.delay.min;
  }

  // Store original fetch
  const originalFetch = global.fetch;

  // Cursed fetch
  global.fetch = function cursedFetch(...args) {
    return new Promise((resolve, reject) => {
      const delay = getRandomDelay();

      setTimeout(() => {
        if (shouldCORS()) {
          const error = new TypeError(getRandomError());
          cursedLog(error.message);
          reject(error);
        } else {
          // Let it through... this time
          originalFetch.apply(global, args)
            .then(response => {
              // But wait! Even successful responses can be cursed
              if (config.affectSuccessful && Math.random() < 0.1) {
                const error = new TypeError(
                  "CORS error: The request succeeded, but we're blocking it anyway. The server sent back beautiful data. You'll never see it."
                );
                cursedLog(error.message);
                reject(error);
              } else {
                resolve(response);
              }
            })
            .catch(reject);
        }
      }, delay);
    });
  };

  // Store original XMLHttpRequest
  const OriginalXHR = global.XMLHttpRequest;

  // Cursed XMLHttpRequest
  function CursedXHR() {
    const xhr = new OriginalXHR();
    const originalOpen = xhr.open;
    const originalSend = xhr.send;

    xhr.open = function(...args) {
      this._corsedUrl = args[1];
      return originalOpen.apply(this, args);
    };

    xhr.send = function(...args) {
      if (shouldCORS()) {
        setTimeout(() => {
          const error = getRandomError();
          cursedLog(error);

          Object.defineProperty(this, 'status', { value: 0 });
          Object.defineProperty(this, 'statusText', { value: '' });
          Object.defineProperty(this, 'responseText', { value: '' });

          if (this.onerror) {
            this.onerror(new ProgressEvent('error'));
          }

          const errorEvent = new Event('error');
          this.dispatchEvent(errorEvent);
        }, getRandomDelay());
      } else {
        return originalSend.apply(this, args);
      }
    };

    return xhr;
  }

  global.XMLHttpRequest = CursedXHR;

  // The Configuration API (for the brave)
  global.CORSed = {
    configure: function(options) {
      Object.assign(config, options);
      if (options.probability > 0.9) {
        console.warn("CORSed: You've set probability above 90%. You absolute monster.");
      }
      return this;
    },

    getConfig: function() {
      return { ...config };
    },

    reset: function() {
      frustrationLevel = 1;
      requestCount = 0;
      fibonacciIndex = 0;
      fibSequence = [1, 1];
      return this;
    },

    getStats: function() {
      return {
        requestCount,
        frustrationLevel,
        currentProbability: Math.min(config.probability * frustrationLevel, 0.99),
        message: frustrationLevel > 2
          ? "Your frustration sustains me."
          : "Just getting warmed up..."
      };
    },

    // For those who've truly given up
    disable: function() {
      global.fetch = originalFetch;
      global.XMLHttpRequest = OriginalXHR;
      console.log("%c🕊️ CORSed disabled. But can you ever truly escape CORS?", 'color: green');
      return this;
    },

    // Restore chaos
    enable: function() {
      global.fetch = cursedFetch;
      global.XMLHttpRequest = CursedXHR;
      console.log("%c😈 CORSed re-enabled. Let the chaos resume.", 'color: red');
      return this;
    },

    // Easter eggs
    pray: function() {
      console.log("🙏 Your prayers fall on deaf ears. CORS knows no mercy.");
      frustrationLevel += 0.5;
      return this;
    },

    sacrifice: function(offering) {
      if (offering === 'coffee' || offering === 'developer') {
        console.log("☕ Your sacrifice has been accepted. CORS is pleased.");
        frustrationLevel = Math.max(1, frustrationLevel - 0.5);
      } else {
        console.log("❌ CORS rejects your pitiful offering.");
        frustrationLevel += 0.3;
      }
      return this;
    },

    blame: function() {
      const scapegoats = [
        "It's definitely a backend issue.",
        "The DevOps team probably broke something.",
        "Works on my machine!",
        "Must be a browser bug.",
        "The intern did it.",
        "Blame the network.",
        "Solar flares.",
        "It's not a bug, it's a feature.",
        "The servers are probably down.",
        "Have you tried clearing your cache?",
      ];
      console.log("🎯 " + scapegoats[Math.floor(Math.random() * scapegoats.length)]);
      return this;
    },

    // Maximum chaos mode
    unleash: function() {
      config.probability = 0.99;
      config.frustrationMultiplier = 3;
      config.gaslightMode = true;
      config.delay = { min: 1000, max: 10000 };
      console.log("%c⚡ UNLIMITED POWER! CORS CHAOS UNLEASHED! ⚡", 'color: red; font-size: 30px; font-weight: bold;');
      return this;
    },

    version: '6.6.6',

    motto: "Abandon all hope, ye who make fetch requests here.",
  };

  // Auto-announce on load
  if (typeof console !== 'undefined') {
    console.log("%c🎭 CORSed loaded. Your API calls are now at my mercy.", 'color: purple; font-size: 16px;');
    console.log("%cTip: Run CORSed.pray() for help. (It won't help)", 'color: gray; font-style: italic;');
  }

})(typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : this);

module.exports = typeof window !== 'undefined' ? window.CORSed : global.CORSed;
