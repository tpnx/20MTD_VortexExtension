# 20MTD_VortexExtension

![20MTD_VortexExtension](https://raw.githubusercontent.com/tpnx/20MTD_VortexExtension/main/docs/banner.jpg)

**[Download on Nexus Mods](https://www.nexusmods.com/site/mods/2702)** · [GitHub releases](https://github.com/tpnx/20MTD_VortexExtension/releases/latest) · [More mods by tpnx](https://www.nexusmods.com/profile/tpnx)

[Vortex](https://www.nexusmods.com/about/vortex/) support for **20 Minutes Till Dawn**: Vortex finds the game, installs BepInEx and manages your mods.

## Features

- Finds the Steam version of the game automatically (Steam app 1966900).
- Downloads and installs **BepInEx 5** (5.4.23.x, Windows x64) when you start managing the game.
- Installs plugin mods and texture packs into `BepInEx\plugins\`.
- Keeps the layout of mods packed with a `BepInEx\` folder, so they do not end up in `BepInEx\plugins\BepInEx\plugins\`.
- Installs mods that replace `Assembly-CSharp.dll` into `MinutesTillDawn_Data\Managed\`. Vortex keeps the original and restores it when you disable the mod.
- Starts the game from Vortex.

## Requirements

- [Vortex](https://www.nexusmods.com/about/vortex/)
- The Steam version of 20 Minutes Till Dawn

## Installation

### With Vortex

In Vortex, open **Extensions**, click **Find more**, search for "20 Minutes Till Dawn" and install the extension. Restart Vortex, open **Games** and click **Manage**.

### Manual

Download `20MTD_VortexExtension-<version>.zip` from the [latest release](https://github.com/tpnx/20MTD_VortexExtension/releases/latest) and drop it onto the drop zone under **Extensions** in Vortex. Restart Vortex afterwards.

## How it works

| File | What it does |
|---|---|
| `index.js` | Registers the game with Vortex and adds installers for mods packed with a `BepInEx\` folder and for mods that replace `Assembly-CSharp.dll`. BepInEx itself is installed through Vortex's own BepInEx support (`modtype-bepinex`). |
| `info.json` | Name, version and Nexus game id (4555) of the extension. |
| `gameart.png` | The picture Vortex shows for the game. |

## Known limitations

- Only the Steam version is detected. With another store, set the game folder by hand in Vortex.
- Mods that replace `Assembly-CSharp.dll` only work with the game version they were made for, and only one of them can be active.
- BepInEx 6 is not supported.

## AI disclosure

This extension was made by tpnx with the help of AI: [Claude Code](https://claude.com/claude-code) by Anthropic.

- **AI-generated:** the JavaScript code and this README, written by Claude based on tpnx's design and requests.
- **Done by a human:** the design, decisions and testing in Vortex and the game, all by tpnx.
- **Images:** the banner at the top of this README and the header and title images of the mod page were created with Claude Code: a drawn emblem and text over a blurred game screenshot.
- **Not included:** the extension's files contain no AI-generated images, audio, voices or models.

Commits made with AI help name Claude as co-author.

## License

[MIT](LICENSE): you may use, change and share this extension, also in your own work, as long as the copyright notice is kept. 20 Minutes Till Dawn, its artwork and all game data belong to their owners and are not covered by this license.
