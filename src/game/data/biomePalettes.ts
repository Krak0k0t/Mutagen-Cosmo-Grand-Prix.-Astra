import type { BiomeId } from '../types';

/**
 * Locked v3.9 color palette constants.
 * Universal grey (#333333) is strictly forbidden across all props, terrain, and landmarks.
 */
export const FORBIDDEN_UNIVERSAL_GREY = 0x333333;

export const CRYSTAL_SALT_PALETTE = {
  saltWhite: 0xf2efe6,      // #F2EFE6 — warm salt white
  shadowBlueGrey: 0xa9b4be, // #A9B4BE — cool blue-grey seam & shadow tone
  waypostAmber: 0xe8a33d,   // #E8A33D — bright amber (waypost vanes/bands only)
  rustBrown: 0x8c4a32,      // #8C4A32 — weathered rust metal (mine skeletons, wreckage)
  darkJoint: 0x2a2622,      // #2A2622 — dark iron joints & strata seams
  warmStone: 0xd1c7b8,      // #D1C7B8 — warm grey-beige outcrop stone
  stoneVein: 0x6b6055,      // #6B6055 — dark horizontal outcrop strata vein
  whisperTeal: 0x7fd9a6,    // #7FD9A6 — Arch-9 Whisper resonance accent (the only alien hue)
} as const;

/**
 * Locked v4.2 Arizona World Strata Palette (Painted Desert, Monument Valley, Antelope Canyon).
 * Universal grey (#333333) remains strictly forbidden.
 */
export const ARIZONA_WORLD_STRATA_PALETTE = {
  terracotta: 0xc1603f,   // #C1603F — terracotta sedimentary strata
  ochre: 0xd89a4a,        // #D89A4A — golden desert ochre strata
  roseCream: 0xe3c6a8,    // #E3C6A8 — pale rose-cream sandstone band
  greyLavender: 0x9c8fa8, // #9C8FA8 — cool grey-lavender mudstone band
  ash: 0xb7aea4,          // #B7AEA4 — weathered ash & talus scree apron
  skyBlue: 0x4a7fb5,      // #4A7FB5 — deep Arizona cumulus sky
} as const;

export const ARIZONA_STRATA_COLORS: readonly number[] = [
  ARIZONA_WORLD_STRATA_PALETTE.terracotta,
  ARIZONA_WORLD_STRATA_PALETTE.ochre,
  ARIZONA_WORLD_STRATA_PALETTE.roseCream,
  ARIZONA_WORLD_STRATA_PALETTE.greyLavender,
  ARIZONA_WORLD_STRATA_PALETTE.ash,
];

export function getArizonaStrataColors(): readonly number[] {
  return ARIZONA_STRATA_COLORS;
}

export interface BiomePropPalette {
  saltWhite: number;
  shadowTone: number;
  waypostAmber: number;
  rustBrown: number;
  darkJoint: number;
  warmStone: number;
  stoneVein: number;
  whisperAccent: number;
  /** Full list of approved hex values for this biome (checked by self-audit). */
  allApproved: readonly number[];
}

export const BIOME_PROP_PALETTES: Record<BiomeId, BiomePropPalette> = {
  crystal: {
    saltWhite: CRYSTAL_SALT_PALETTE.saltWhite,
    shadowTone: CRYSTAL_SALT_PALETTE.shadowBlueGrey,
    waypostAmber: CRYSTAL_SALT_PALETTE.waypostAmber,
    rustBrown: CRYSTAL_SALT_PALETTE.rustBrown,
    darkJoint: CRYSTAL_SALT_PALETTE.darkJoint,
    warmStone: CRYSTAL_SALT_PALETTE.warmStone,
    stoneVein: CRYSTAL_SALT_PALETTE.stoneVein,
    whisperAccent: CRYSTAL_SALT_PALETTE.whisperTeal,
    allApproved: [
      CRYSTAL_SALT_PALETTE.saltWhite,
      CRYSTAL_SALT_PALETTE.shadowBlueGrey,
      CRYSTAL_SALT_PALETTE.waypostAmber,
      CRYSTAL_SALT_PALETTE.rustBrown,
      CRYSTAL_SALT_PALETTE.darkJoint,
      CRYSTAL_SALT_PALETTE.warmStone,
      CRYSTAL_SALT_PALETTE.stoneVein,
      CRYSTAL_SALT_PALETTE.whisperTeal,
      ...ARIZONA_STRATA_COLORS,
    ],
  },
  canyon: {
    saltWhite: ARIZONA_WORLD_STRATA_PALETTE.roseCream,
    shadowTone: ARIZONA_WORLD_STRATA_PALETTE.greyLavender,
    waypostAmber: 0xe8a33d,
    rustBrown: 0x8c4a32,
    darkJoint: 0x2a2622,
    warmStone: ARIZONA_WORLD_STRATA_PALETTE.terracotta,
    stoneVein: ARIZONA_WORLD_STRATA_PALETTE.ash,
    whisperAccent: 0x1e8f83,
    allApproved: [
      0xe8a33d,
      0x8c4a32,
      0x2a2622,
      0x1e8f83,
      ...ARIZONA_STRATA_COLORS,
    ],
  },
  spore: {
    saltWhite: 0xd9ece6,
    shadowTone: 0x6e918d,
    waypostAmber: 0xe8a33d,
    rustBrown: 0x8c4a32,
    darkJoint: 0x2a2622,
    warmStone: 0x839e96,
    stoneVein: 0x3b5752,
    whisperAccent: 0x7fd9a6,
    allApproved: [0xd9ece6, 0x6e918d, 0xe8a33d, 0x8c4a32, 0x2a2622, 0x839e96, 0x3b5752, 0x7fd9a6, ...ARIZONA_STRATA_COLORS],
  },
  storm: {
    saltWhite: 0xe2e7ec,
    shadowTone: 0x7a8b9d,
    waypostAmber: 0xe8a33d,
    rustBrown: 0x8c4a32,
    darkJoint: 0x2a2622,
    warmStone: 0x8f9ba8,
    stoneVein: 0x45505e,
    whisperAccent: 0x4a7fb5,
    allApproved: [0xe2e7ec, 0x7a8b9d, 0xe8a33d, 0x8c4a32, 0x2a2622, 0x8f9ba8, 0x45505e, 0x4a7fb5, ...ARIZONA_STRATA_COLORS],
  },
  needle: {
    saltWhite: 0xeaf0f6,
    shadowTone: 0x8396ab,
    waypostAmber: 0xe8a33d,
    rustBrown: 0x8c4a32,
    darkJoint: 0x2a2622,
    warmStone: 0x9aa6b5,
    stoneVein: 0x465161,
    whisperAccent: 0x7fd9a6,
    allApproved: [0xeaf0f6, 0x8396ab, 0xe8a33d, 0x8c4a32, 0x2a2622, 0x9aa6b5, 0x465161, 0x7fd9a6, ...ARIZONA_STRATA_COLORS],
  },
  epicenter: {
    saltWhite: 0xede5df,
    shadowTone: 0x8a7d87,
    waypostAmber: 0xe8a33d,
    rustBrown: 0x8c4a32,
    darkJoint: 0x2a2622,
    warmStone: 0x9c8e89,
    stoneVein: 0x473a3d,
    whisperAccent: 0x7fd9a6,
    allApproved: [0xede5df, 0x8a7d87, 0xe8a33d, 0x8c4a32, 0x2a2622, 0x9c8e89, 0x473a3d, 0x7fd9a6, ...ARIZONA_STRATA_COLORS],
  },
};

export function getBiomePropPalette(biome: BiomeId): BiomePropPalette {
  return BIOME_PROP_PALETTES[biome] ?? BIOME_PROP_PALETTES.crystal;
}

export function isColorInBiomePalette(biome: BiomeId, colorHex: number): boolean {
  if (colorHex === FORBIDDEN_UNIVERSAL_GREY) return false;
  return getBiomePropPalette(biome).allApproved.includes(colorHex);
}
