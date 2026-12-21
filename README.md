# Scotia WealthLab — student concept prototype

A mobile-first, multi-page static website demonstrating a hypothetical AI-powered investing companion designed to work alongside Scotia iTRADE.

> **Unofficial educational prototype.** Not affiliated with Scotiabank. Does not access live financial accounts, make investment recommendations, or execute trades.

## Run locally

Open `index.html` in any modern browser. Alternatively, in VS Code use the **Live Server** extension and select **Open with Live Server**.

## Deploy on GitHub Pages

1. Create a GitHub repository and upload all files in this folder (including the `.vscode` folder if desired).
2. Go to **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then click **Save**.
5. Open the Pages URL once GitHub finishes publishing.

## Folder layout

- `index.html` — dashboard and investment growth simulator.
- `budget.html` — monthly cash-flow calculator.
- `research.html` — rule-based educational coach demo.
- `how-to-use.html` — lessons and demo instructions.
- `about.html` — concept pitch, innovation, and limitations.
- `script.js` — shared interactive behavior and math.
- `style.css` — mobile-first app UI and navigation.
- `.vscode/settings.json` — VS Code Live Server convenience settings.

## What works

The simulator recalculates a fixed-rate compound growth example and redraws its chart. The budget calculator updates live. The educational coach answers predefined questions, clearly marked as a demonstration.

## What is not implemented

No real AI model, brokerage integration, authentication, personal financial data access, market prediction, or order execution. The 0%, 5%, and 8% investment scenarios are illustrative fixed returns **not** probability-based market forecasts. Results exclude fees, taxes, inflation, and market volatility.

## Pitch idea

“Scotia iTRADE offers investing tools. WealthLab helps beginners understand what investment decisions could mean for their future.”
