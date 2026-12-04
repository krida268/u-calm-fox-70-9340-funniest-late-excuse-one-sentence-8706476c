const excuse = "Sorry I'm late — I got wedged in the revolving door with a man carrying a tuba, and after eleven minutes we are legally a duo.";
const { mkdirSync, writeFileSync } = await import("node:fs"); const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(dir, { recursive: true }); writeFileSync(dir + "/entry.txt", excuse, "utf8");
