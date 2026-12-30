# Radio Ridge

Run a three-scene mystery about a radio that broadcasts tomorrow’s news. Choose the next location together and read the clues aloud.

[Open Radio Ridge](https://winterlabs.srv1165436.hstgr.cloud/radio-ridge/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/radio-ridge/watch.html) · [Read the project notes](projects/radio-ridge/README.md)

[![Radio Ridge film poster](projects/radio-ridge/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/radio-ridge/watch.html)

Built for [Kids on Bikes Jam](https://itch.io/jam/kids-on-bikes-jam). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/radio-ridge/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/radio-ridge/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py radio-ridge
```

To test the hosted app and film playback, run `python test/flows.py radio-ridge --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/radio-ridge/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/projects/radio-ridge/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/motion/radio-ridge) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/radio-ridge.mp4). The film’s SHA-256 digest is `669b65f7912a3ced1b70df05a1cd536ffc469fd960f2ec7c8841383286cc4c53`.
