VATSIM Liveboard – Bug Report Setup

1. Deploy this folder to Netlify (index.html at the site root; keep the netlify/ folder).
2. In Netlify, open Site configuration / Environment variables.
3. Add an environment variable:
   Key: DISCORD_BUG_WEBHOOK
   Value: paste your newly regenerated Discord webhook URL
4. Redeploy the site so the function receives the new variable.

The webhook URL is intentionally NOT stored in index.html or in the downloadable source code.
The form posts to /.netlify/functions/bug-report, and the Netlify Function forwards the report to Discord.
