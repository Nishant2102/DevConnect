# DevConnect

A local, searchable shortlist of developer profiles. Add a GitHub username and skills, filter the list or open a saved profile on GitHub. Resubmitting the same username updates its skills.

## Try it

Run `python3 -m http.server 8000` from this directory and visit http://localhost:8000. Add Nishant2102 with Java and Python, refresh, search for Java, then remove the entry.

The app stores entries in browser localStorage. It does not verify accounts, synchronize across devices or send messages. No API credentials or build tools are needed.

Run `node --test test.js` with Node 20+ for a lightweight offline behavior check.
