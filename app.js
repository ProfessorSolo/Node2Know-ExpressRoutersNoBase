"use strict";

/**
 * Node2Know — Express Routers (No Base Path)
 *
 * Routers let you split routes into separate files.
 * Think: “mini-apps” that you plug into your main app.
 *
 * In THIS repo, we mount the router with NO base path:
 *
 *   app.use(thingRouter);
 *
 * That means the router must define FULL paths like:
 *   /things
 *   /things/:id
 *
 * Next repo: we’ll mount with a base path (ex: app.use("/things", router))
 * so the router can define shorter paths (ex: "/" and "/:id").
 */

const express = require("express");
const app = express();

const thingRouter = require("./routes/thingRouter");

const PORT = process.env.PORT || 3000;

// Mount the router WITHOUT a base path.
// Router must contain the full route paths.
app.use(thingRouter);

app.listen(PORT, () => {
  console.log(`Created process at PID: ${process.pid}`);
  console.log(`Listening on port: ${PORT}`);
  console.log(`Try: http://localhost:${PORT}/things`);
  console.log(`Try: http://localhost:${PORT}/things/42`);
});
