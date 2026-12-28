const { migrate, seed } = require("./db");
(async () => {
  await migrate();
  await seed();
  const port = process.env.PORT || 4000;
  require("./app").listen(port, () => console.log(`API and admin on :${port}`));
})().catch((e) => { console.error(e.message); process.exit(1); });
