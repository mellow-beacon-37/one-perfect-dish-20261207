// Soto Ayam Lamongan — One Perfect Dish
// A golden turmeric chicken soup from Lamongan, East Java, Indonesia.
// Prints the full recipe to stdout and writes the identical text to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no randomness, no dates, no timestamps.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SOTO AYAM LAMONGAN — East Java's Golden Chicken Soup

Serves 4  |  Total time: about 1 hour 15 minutes

Golden, fragrant, and quietly addictive: a clear turmeric broth humming with
lemongrass and lime leaf, ladled over silky rice vermicelli and shredded chicken,
then crowned with koya — the toasted shrimp-cracker powder that makes Lamongan's
soto unlike any other. One spoonful and you understand why the street stalls of
East Java sell out by noon.

INGREDIENTS

For the broth and chicken:
- 1 whole free-range chicken (about 1.4 kg), cut into 4 pieces
- 2.5 litres (10 cups) water
- 3 stalks lemongrass, bruised and knotted
- 4 kaffir lime leaves, torn
- 2 bay leaves (Indonesian salam if you can find them)
- 1 tbsp palm sugar
- 1 tbsp salt, plus more to taste
- 1 tsp ground white pepper

For the bumbu (spice paste):
- 8 shallots, peeled
- 5 cloves garlic
- 4 cm fresh turmeric, peeled (or 1.5 tsp ground turmeric)
- 3 cm fresh ginger, peeled
- 3 cm fresh galangal, peeled
- 4 candlenuts (kemiri), toasted
- 1 tsp coriander seeds, toasted
- 1/2 tsp cumin seeds, toasted

To serve (per bowl):
- 100 g dried rice vermicelli (bihun), soaked in hot water until soft, drained
- 2 hard-boiled eggs, halved
- 100 g bean sprouts, blanched 30 seconds
- 2 spring onions, finely sliced
- 2 tbsp fried shallots (bawang goreng)
- 2 tbsp koya (see tip below)
- 1 lime, cut into wedges
- Sambal, to taste
- Cooked rice or lontong (compressed rice cakes), optional

STEPS

1. Make the bumbu. Blend the shallots, garlic, turmeric, ginger, galangal,
   candlenuts, coriander and cumin with a splash of water into a smooth paste.
2. Fry the paste. Heat 2 tbsp oil in a large pot over medium heat. Fry the
   bumbu, stirring, for 6-8 minutes until deeply fragrant and the oil separates
   at the edges — this is the flavour base, do not rush it.
3. Build the broth. Add the lemongrass, lime leaves, bay leaves, water, palm
   sugar, salt and pepper. Bring to a boil, then lower the heat.
4. Poach the chicken. Add the chicken pieces, cover, and simmer gently for
   35-40 minutes until the meat is tender and the broth is golden. Skim any
   foam. Lift the chicken out and shred the meat while it is still warm — it
   falls apart easily and stays juicy. Discard the bones. Taste the broth and
   adjust salt — it should be savoury, aromatic, and bright.
5. Prepare the bowls. Divide the vermicelli, bean sprouts and shredded chicken
   among four bowls. Lay an egg half in each.
6. Ladle and finish. Pour the hot broth over each bowl. Top with spring
   onions, fried shallots, and a generous spoonful of koya — the powder melts
   into the broth and thickens it into something silky and savoury.
7. Serve immediately with lime wedges and sambal on the side, so each person
   squeezes and seasons their own bowl. Offer rice or lontong alongside for a
   heartier meal.

TIP — Koya, the Lamongan signature: crush 100 g prawn crackers (kerupuk
udang) to a fine powder with a mortar or food processor, then mix with
2 cloves of fried garlic, pounded fine. Kept in a jar, it lasts two weeks
and transforms any soup it touches.

Selamat makan — and do not skip the koya. It is the whole point.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
process.stdout.write(RECIPE);
