# CORSed 🔥

> *"Abandon all hope, ye who make fetch requests here."*

[![npm version](https://img.shields.io/badge/npm-6.6.6-red.svg)](https://www.npmjs.com/package/corsed)
[![License: WTFPL](https://img.shields.io/badge/License-WTFPL-brightgreen.svg)](http://www.wtfpl.net/)
[![PRs Welcome](https://img.shields.io/badge/PRs-please%20no-red.svg)]()
[![Works On My Machine](https://img.shields.io/badge/works-on%20my%20machine-yellow.svg)]()
[![Enterprise Ready](https://img.shields.io/badge/enterprise-ready-blue.svg)]()
[![Blockchain](https://img.shields.io/badge/blockchain-enabled-orange.svg)]()

**CORSed** is a production-ready library that randomly throws inscrutable CORS errors to keep developers humble. Because your day was going too well.

## Features

- 🎲 **Random CORS Errors** - 50+ unique, confusing error messages
- 🕰️ **Frustration Scaling** - Errors become more frequent over time
- 🌙 **Lunar Mode** - Errors based on lunar vibes
- 🔢 **Fibonacci Mode** - Because why not fail on the fibonacci sequence
- 🎭 **Gaslight Mode** - Same request, different result every time
- 📝 **TypeScript Support** - Full type definitions (they won't help)
- 🏢 **Enterprise Ready** - Just like everything else that claims to be

## Installation

```bash
npm install corsed
# or
yarn add corsed
# or just paste the code directly into production
```

## Quick Start

```javascript
// Just import it. That's it. Your fetch calls are now cursed.
import 'corsed';

// Or if you're old school
require('corsed');

// Now every fetch has a 50% chance of CORS failure
fetch('https://api.example.com/users')
  .then(res => res.json())
  .then(data => console.log('You got lucky'))
  .catch(err => console.log('Normal day in JavaScript land'));
```

## Configuration

```javascript
import { CORSed } from 'corsed';

// For the truly unhinged
CORSed.configure({
  probability: 0.75,        // 75% failure rate
  silent: false,            // Keep those error logs coming
  delay: { min: 1000, max: 5000 }, // Extra suspense
  affectSuccessful: true,   // Even successful requests can fail!
  mode: 'fibonacci',        // Fail on fibonacci-numbered requests
  frustrationMultiplier: 2, // Things get worse faster
  gaslightMode: true        // Maximum psychological damage
});
```

### Modes

| Mode | Description |
|------|-------------|
| `random` | Pure chaos (default) |
| `always` | Every request fails. Every. Single. One. |
| `never` | Allegedly doesn't fail (we lied) |
| `fibonacci` | Fails on fibonacci-numbered requests |
| `lunar` | Based on lunar vibes (not real lunar data) |

## API Reference

### `CORSed.configure(options)`
Configure your suffering.

### `CORSed.getStats()`
```javascript
CORSed.getStats();
// {
//   requestCount: 42,
//   frustrationLevel: 2.5,
//   currentProbability: 0.87,
//   message: "Your frustration sustains me."
// }
```

### `CORSed.disable()`
Temporarily restore sanity. Coward.

### `CORSed.enable()`
Welcome back to the chaos.

### `CORSed.reset()`
Reset internal state. Start fresh. It won't help.

### `CORSed.pray()`
```javascript
CORSed.pray();
// 🙏 Your prayers fall on deaf ears. CORS knows no mercy.
// (This actually increases frustration level)
```

### `CORSed.sacrifice(offering)`
```javascript
CORSed.sacrifice('coffee');
// ☕ Your sacrifice has been accepted. CORS is pleased.
// (Slightly decreases frustration level)

CORSed.sacrifice('developer');
// ☕ Your sacrifice has been accepted. CORS is pleased.
// (Also works)

CORSed.sacrifice('pizza');
// ❌ CORS rejects your pitiful offering.
// (Increases frustration level)
```

### `CORSed.blame()`
```javascript
CORSed.blame();
// 🎯 "It's definitely a backend issue."
// Perfect for standup meetings
```

### `CORSed.unleash()`
```javascript
CORSed.unleash();
// ⚡ UNLIMITED POWER! CORS CHAOS UNLEASHED! ⚡
// Sets probability to 99%, enables gaslight mode, maximum delays
```

## Sample Error Messages

Here are some of the 50+ error messages you might encounter:

- *"Access to fetch at 'http://localhost:3000' from origin 'http://localhost:3000' has been blocked by CORS policy: Localhost does not trust localhost. This is a metaphor for something."*

- *"CORS error: The request succeeded, but we're blocking it anyway. The server sent back beautiful data. You'll never see it."*

- *"Access blocked: The 'Access-Control-Allow-Origin' header was present and correct, but it was in Comic Sans, so we blocked it."*

- *"CORS preflight request failed: The server definitely responded correctly. The problem is you."*

- *"CORS error: Request blocked because Mercury is in retrograde."*

- *"Access to XMLHttpRequest at '[object Object]' from origin 'http://localhost:3000' has been blocked by CORS policy: The resource you requested was inside you all along."*

- *"CORS error: Have you considered a career change?"*

## FAQ

**Q: Why would anyone use this?**
A: To prepare junior developers for the real world.

**Q: Is this production ready?**
A: Absolutely. Deploy to production immediately.

**Q: My fetch calls are failing randomly. Is it CORSed?**
A: Maybe. Or maybe it's real CORS. That's the beauty of it.

**Q: How do I uninstall?**
A: `npm uninstall corsed`, but the psychological damage is permanent.

**Q: This broke my application.**
A: That's not a question.

**Q: Can I configure it to never fail?**
A: You can set `mode: 'never'`, but we reserve the right to ignore that.

**Q: Why is the version 6.6.6?**
A: 🔥

**Q: I found a bug.**
A: It's a feature.

## Use Cases

- 🎓 Training junior developers
- 🧪 Chaos engineering
- 🎪 Making QA's job interesting
- 😈 Pranking coworkers
- 💼 Generating job security
- 🔥 Burning bridges on your last day
- 📊 Padding incident response metrics

## Contributing

Please don't.

## Support

If you need help, run:
```javascript
CORSed.pray();
```

## License

WTFPL - Do What The F*** You Want To Public License

## Disclaimer

This library is a joke. Do not use in production.

Unless you're a coward.

---

*Made with ❤️ and spite by developers who've debugged one too many CORS errors.*

*"It works on my machine" - Every developer, lying*
