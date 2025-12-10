# Tic Tac Toe

Interactive tic tac toe built with Next.js App Router and TypeScript. The game supports local multiplayer, a persistent scoreboard per session, winning line highlights, and adaptive styling for light and dark themes.

## Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to play.  
`npm run lint` runs ESLint, and `npm run build` produces the production bundle.

## Gameplay Features

- Responsive 3×3 board with large tap targets for touch devices.
- Automatic win detection with glowing highlight across the winning line.
- Scoreboard tracking wins, draws, and completed rounds.
- Alternating starting player after each completed round for fairness.
- Reset action that clears the board and scoreboard in one click.

## Deployment

This project is ready to deploy to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-c3fcc996
```

After deployment, confirm the site is live by curling `https://agentic-c3fcc996.vercel.app`.
