/**
 * The screenshot desktop's own launcher art: two-tone sprites (`1` outline, `2` fill, `0` empty) for
 * the folders, the image files and the desktop applications. They are a separate set from the
 * one-colour pixel registry in icons.ts on purpose: the desktop draws its launchers in two tones,
 * while the page's contextual glyphs stay single-colour. `folder` and `picture` here are the desktop
 * versions of the registry glyphs of the same name.
 */
const DESKTOP_SPRITES = {
  terminal: ['111111111111', '122222222221', '100000000001', '102000000001', '100200000001', '102000222001', '100000000001', '111111111111'],
  paint: [
    '0000011110000000',
    '0111112211110000',
    '0122111112210011',
    '0122222222210112',
    '0121111111211120',
    '0121000001011200',
    '0121022000112000',
    '0121222001120000',
    '0121000011200000',
    '0121000221210000',
    '0121002221210000',
    '0121011221210000',
    '0121111111210000',
    '0122222222210000',
    '0111111111110000',
    '0000000000000000',
  ],
  folder: ['011110000000', '122221111110', '122222222210', '111111111111', '122222222221', '122222222221', '122222222221', '111111111111'],
  games: ['000111111000', '001222222100', '011212212110', '122111222221', '122212212221', '122111111221', '111000000111'],
  picture: ['111111111111', '122222222221', '120022212221', '122222111221', '122112111121', '121111111111', '111111111111'],
} as const satisfies Record<string, readonly string[]>;

export type DesktopSpriteName = keyof typeof DESKTOP_SPRITES;
export const desktopSpriteNames = Object.keys(DESKTOP_SPRITES) as DesktopSpriteName[];
export const isDesktopSprite = (name: string): name is DesktopSpriteName => name in DESKTOP_SPRITES;

/** A sprite's two tones as SVG paths on its own grid. */
export function desktopSprite(name: DesktopSpriteName): { cols: number; rows: number; outline: string; fill: string } {
  const rows: readonly string[] = DESKTOP_SPRITES[name];
  const path = (tone: string) => rows.flatMap((row, y) => [...row].map((cell, x) => (cell === tone ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  return { cols: rows[0].length, rows: rows.length, outline: path('1'), fill: path('2') };
}
