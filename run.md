cd /home/morteza/Desktop/POS
npm install
npm --prefix api install
(Equivalent: cd api && npm install && cd ...)

That installs the Electron app, root tooling, and the API package under api/.

Run the application
Option A — Desktop (normal product experience)

npm start
This launches Electron (electron .). On first run it can take several minutes while it downloads and unpacks bundled MongoDB. Later starts are much faster. You should get the first-time setup flow (shop/user, etc.).

Option B — Browser (handy for UI / refresh)

npm run dev
Then open:

http://localhost:3000/public/login.html

npm run dev creates dev secrets in api/.env (gitignored), builds the frontend if needed, starts MongoDB and the API, and proxies through port 3000. Stop everything with Ctrl+C.

Ports and logs (if something fails)
Stock Posnic defaults (from the docs):

Service Address
API
http://127.0.0.1:42590 (dev browser flow uses port 3000 as the entry)
MongoDB
mongodb://127.0.0.1:47590
Linux log (check here first if the app won’t start):

~/.config/posnic/app.log

Optional: UI work
If you change frontend sources and things look stale:

npm run prepare:frontend
Ghazal fork note: same install/run steps; see docs/development/DEVELOPMENT_GUIDE.md for fork-specific docs.

Verify install (optional)

cd api && npm test
cd .. && npm test
Typical problems
npm install fails early → Upgrade to Node 22.12+.
Long wait on first npm start → Normal (MongoDB bootstrap).
Electron window doesn’t open → Read ~/.config/posnic/app.log; port conflicts are possible (ports are derived from app name and stored under user data in .ports.json).
Missing GTK/libs on minimal Linux → Electron may need common desktop libraries; the log usually says what failed.
Short checklist for you:

cd /home/morteza/Desktop/POS
nvm use # if you use nvm
npm install
npm --prefix api install
npm start # or: npm run dev → browser login URL above
I’m in Ask mode, so I can’t run these on your machine. If you want that done automatically or hit a specific error, paste the log snippet or switch to Agent mode.
