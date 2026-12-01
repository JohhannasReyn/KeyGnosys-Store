export interface Feature { title: string; body: string }
export interface FeatureGroup { id: string; eyebrow: string; title: string; lede: string; items: Feature[] }

/** Every specified capability, written as built. Source: the app repo's docs/SPEC.md and docs/specs/. */
export const featureGroups: FeatureGroup[] = [
  {
    id: 'map',
    eyebrow: 'Learn by doing',
    title: 'The map',
    lede: 'An on-screen keyboard that shows the shortcuts you could be using, at the moment you would use them.',
    items: [
      { title: 'Adapts to the active app', body: "Hold Ctrl in your browser and the keys show its shortcuts. Switch to your editor and they relabel to its own." },
      { title: 'Four legend layers', body: 'Base characters, Shift, the focused app’s shortcuts and your CapsLock bindings, each shown when you hold its key.' },
      { title: 'Live visual feedback', body: 'Keys and modifiers light up as you press them, so you see what the machine thinks you typed.' },
      { title: 'Out of your way', body: 'Translucent, pinnable and click-through. Summon it under the pointer, or hide it once the shortcuts are muscle memory.' },
      { title: 'Layouts and themes', body: 'Bundled layouts for full-size ANSI and ISO keyboards and popular laptops, real key shapes included, with light and dark themes.' },
      { title: 'Layer indicator', body: 'With the keyboard hidden, a small indicator shows when the CapsLock layer is engaged, so it never looks like a broken keyboard.' },
    ],
  },
  {
    id: 'layer',
    eyebrow: 'Home-row control',
    title: 'The CapsLock layer',
    lede: 'CapsLock becomes a control layer. While it is engaged, your keys drive the mouse and switch between apps.',
    items: [
      { title: 'Pointer motion', body: 'Smooth, ramped movement from the home row, with a precision key for fine placement.' },
      { title: 'Clicks and dragging', body: 'Left, right and middle click, double-click, and a drag lock that holds the button until you release it.' },
      { title: 'Scrolling', body: 'Held scrolling in any direction, plus one-press page scrolls.' },
      { title: 'Jump anywhere', body: 'Warp to a cell of a 3×3 grid, a corner, the centre, or another monitor in one keystroke.' },
      { title: 'Apps and monitors', body: 'Cycle through open apps, jump to numbered slots, focus another monitor, or send the focused window there.' },
      { title: 'Pass-through keys', body: 'Send any key literally while the layer is engaged, for the keys you still need as themselves.' },
    ],
  },
  {
    id: 'yours',
    eyebrow: 'Customise everything',
    title: 'Make it yours',
    lede: 'Every key, every layer and every layout is yours to change, without editing a file.',
    items: [
      { title: 'Binding editor', body: 'Click Define, click a key, pick what it does. The layer does the new thing immediately, with undo.' },
      { title: 'Per-program keymaps', body: 'Give any program its own bindings. Keys you leave alone inherit your universal map.' },
      { title: 'Macro recorder', body: 'Record keystrokes and mouse actions, then put the macro on any key of the layer. A safety stop ends a run at once and releases everything it held.' },
      { title: 'Macro chaining', body: 'Prepend and append recorded steps to other macros to build a series of events.' },
      { title: 'Universal or per-program macros', body: 'Run a macro everywhere, or keep it to the one program it was made for.' },
      { title: 'Visual layout editor', body: 'Draw your own keyboard: move, resize, align and snap keys, including segmented keys like an ISO Enter.' },
      { title: 'Settings and profiles', body: 'Tune speeds, behaviour and app profiles from a settings dialog and a profile editor.' },
    ],
  },
  {
    id: 'share',
    eyebrow: 'Work together',
    title: 'Share your setup',
    lede: 'One file carries your layer, your per-program maps and your macros, so a whole team can work the same way.',
    items: [
      { title: 'Export to one file', body: 'Export your layer map, per-program maps and macros together, with a preview of exactly what goes in.' },
      { title: 'Import by dropping it', body: 'Drop a shared file on the keyboard to import it. A preview lists every key it changes before anything is saved.' },
      { title: 'Backup and undo', body: 'Every import keeps a backup of what it replaced, and one Undo puts your setup back.' },
      { title: 'Configs for your team', body: 'Build a setup once for your team’s tools and hand everyone the same file.' },
    ],
  },
];
