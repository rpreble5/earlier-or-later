# Earlier or later?

A family game for the TV, with phones as the remotes. Slot candy, cars, movies and moments into one
shared timeline, bank your points or push your luck, and decide whether to believe everyone else.

## Play

1. Open the game's web page on a laptop and put the laptop on the TV (HDMI, AirPlay or casting).
2. Click **Turn on sound and full screen**.
3. Everyone points their phone camera at the square on the TV.

There is nothing to install. You need internet, and the laptop has to stay open with the game on
screen, because that page is running the game. If the page is refreshed, the game picks up where it
left off. If a phone locks or drops off, it rejoins by itself.

**If phones can't find the TV,** put them on the same Wi-Fi as the laptop, and not on a guest network.

Keys on the TV: **F** full screen, **M** sound.

## How it works

- **Place a card.** A wide gap is worth 3, a narrow one (25 years or less) 5, a tight squeeze (12 or less) 8.
- **Bank it, or push on.** A second card in a turn has a bonus of 1, a third has 2. Miss one and you
  lose what you haven't banked.
- **Believe or doubt.** Everyone else secretly judges each card. Believing correctly earns 1, catching
  a mistake earns 2.
- **Choose your next card.** After your turn, pick one of three categories for each card you used, or
  pay 2 for any category. If you missed, whoever is in last place picks for you.
- **Catching up.** Last place picks any category free. Ahead of second place by 10 or more, you get one
  dealt category, and choosing costs 4. Behind the leader by 10 or more (15 with four or more players),
  you get 2 extra points per right card and one clue a turn: the decade.
- **Keeping it roomy.** The timeline holds 10 cards. When it fills up, one leaves from the busiest spot.
- First to 25, 50 or 75 sets off the last round, and everyone gets the same number of turns.

## Change things

GitHub Pages serves the `docs` folder, so anything pushed there is live a minute or so later.
Run `npm install` once, then:

| To change | Edit | Then run |
|---|---|---|
| Points, bonuses, catch-up rules, game length | `RULES` in `docs/game.js` | `node tools/simulate.mjs` to see if it is still fair |
| Cards and categories | `tools/card-list.mjs` | `npm run cards && npm run credits && npm run site` |
| Button colors and pictures | `docs/looks.js` | `npm run thumbs` |

After changing anything in `docs`, run `npm run stamp` so browsers pick up the new files together.
`npm test` checks the rules and the stamp. `docs/link.js` connects phones to the TV page, using the free
[PeerJS](https://peerjs.com) service to introduce them.

### Without internet

`npm run package`, then double-click **Play on Mac** or **Play on Windows**. That version needs
[Node.js](https://nodejs.org) and runs entirely over your own Wi-Fi.

## Credits

See the game's credits page, `docs/credits.html`, which also covers the music. Photos are shared under the licenses listed there.
Covers, posters and packaging belong to their owners and appear only so players can recognize a card.
To have one removed, open an issue.
