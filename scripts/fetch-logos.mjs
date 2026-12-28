// Downloads official-colour brand logos (devicon, MIT licence) into public/logos.
// Run once on your machine:  npm run logos
// Missing logos are fine: the site falls back to a thin line icon.
import { mkdir, writeFile } from "node:fs/promises";

const SLUGS = [
  "java", "python", "cplusplus", "php", "html5", "dart", "flutter", "nodejs",
  "tensorflow", "moodle", "mysql", "postgresql", "github", "postman", "figma", "xampp",
];
const BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

await mkdir("public/logos", { recursive: true });

for (const slug of SLUGS) {
  let saved = false;
  for (const variant of ["original", "plain"]) {
    try {
      const res = await fetch(`${BASE}/${slug}/${slug}-${variant}.svg`);
      if (!res.ok) continue;
      await writeFile(`public/logos/${slug}.svg`, await res.text());
      console.log(`✓ ${slug} (${variant})`);
      saved = true;
      break;
    } catch {
      /* try next variant */
    }
  }
  if (!saved) console.log(`– ${slug}: not found, using line icon fallback`);
}

try {
  const lic = await fetch("https://raw.githubusercontent.com/devicons/devicon/master/LICENSE");
  if (lic.ok) await writeFile("public/logos/LICENSE-devicon.txt", await lic.text());
  console.log("✓ licence saved");
} catch {
  console.log("– could not download licence; see https://github.com/devicons/devicon");
}
