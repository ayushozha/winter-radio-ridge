# Radio Ridge

Run a three-scene mystery about a radio that broadcasts tomorrow’s news. Choose the next location together and read the clues aloud.

## How to play

Follow each clue to the next stop. A detour uncovers a rumor. Read it aloud, then decide as a group whether to follow it or turn back.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.

An unofficial, original tabletop session aid for groups playing Kids on Bikes. No sourcebook text or mechanics are reproduced. Choose a facilitator. Give each player one memory of their home town and a reason they might want to change tomorrow. Read the clue, invite everyone to describe the trip, then pass control to the next player. After each ending, agree on one detail that will change next time. Use your own tabletop rules for uncertain outcomes. No affiliation with the publisher.

## Development

Made for [Kids on Bikes Jam](https://itch.io/jam/kids-on-bikes-jam). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_radio_ridge.py` also covers touch, keyboard, undo, restart and replay.
