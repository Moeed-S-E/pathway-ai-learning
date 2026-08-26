import { attachApiErrors, attachClient, createApp } from "./app.js";

async function start() {
  const app = createApp();
  attachApiErrors(app);
  await attachClient(app);
  const requestedPort = process.env.PORT ? Number(process.env.PORT) : 5000;
  const server = app.listen(requestedPort, () => {
    const address = server.address();
    const port = typeof address === "object" && address ? address.port : requestedPort;
    console.log(`Pathway MERN server listening at http://localhost:${port}`);
  });
}

start().catch((error) => { console.error(error); process.exit(1); });
