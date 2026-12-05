// A Poem for the Last Message You Never Sent — make.fun entry
// Writes ONE poem (English, original work) to the absolute path /output/entry.txt.
// No network, no extra files, no reading from anywhere else.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `In the car outside your house, engine running,
I typed it: Dad, I get it now — the long shifts,
the hands that came home smelling of diesel,
the way you said love without ever saying the word.

Your shape moved behind the curtain, a small weather.
The porch light held the driveway like a held breath.
My thumb hovered over send until the screen went dark
and took my face with it.

I drove away with the words still in my pocket,
warm as the last slice you always saved for me —
still on the plate, still waiting
for a mouth brave enough to take it.
`;

// Validation guard: the poem must satisfy the sealed scorer gate before
// anything is written — UTF-8 text of 1 to 1000 characters, not only
// white space, and within the rules' 2000-character cap. Fail loudly
// instead of writing a bad entry.
if (
  POEM.length < 1 ||
  POEM.length > 1000 ||
  POEM.trim().length === 0
) {
  throw new Error(
    `Poem failed validation: ${POEM.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
