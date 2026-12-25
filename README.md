# DevConnect

A small address book for GitHub profiles. Save a username with a few skills, then search by either. Saving the same username again updates the skills.

Run `python3 -m http.server 8000` and visit http://localhost:8000. Try adding `Nishant2102` with `Java, Python`, then search for `java`.

Everything stays in local storage. The only time you need GitHub is when you open a profile link. There's no account lookup or sync between devices.

The test runs with `node --test test.js` on Node 20 or newer.
