const path = require("path");
const { fs, util } = require("vortex-api");

const GAME_ID = "20minutestildawn"; // must match the Nexus Mods domain name
const STEAM_ID = "1966900";
const EXE = "MinutesTillDawn.exe";
const MANAGED = path.join("MinutesTillDawn_Data", "Managed");
const GAME_DLL = "assembly-csharp.dll";
const MODTYPE_GAME_DLL = `${GAME_ID}-assembly`;

const segmentsOf = (file) => file.split(path.sep);
const bepinexIndex = (file) => segmentsOf(file).findIndex((seg) => seg.toLowerCase() === "bepinex");
// A real file somewhere below a "BepInEx" folder (archives also list directories).
const isBepInExFile = (file) => {
  const idx = bepinexIndex(file);
  return idx !== -1 && !file.endsWith(path.sep) && idx < segmentsOf(file).length - 1;
};
const isGameDll = (file) => path.basename(file).toLowerCase() === GAME_DLL;

// Some mods ship a modified Assembly-CSharp.dll that replaces the game's own file.
// Vortex keeps a backup of the original and restores it when the mod is disabled.
async function testGameDll(files, gameId) {
  return { supported: gameId === GAME_ID && files.some(isGameDll), requiredFiles: [] };
}

async function installGameDll(files) {
  return {
    instructions: [
      { type: "copy", source: files.find(isGameDll), destination: "Assembly-CSharp.dll" },
      { type: "setmodtype", value: MODTYPE_GAME_DLL },
    ],
  };
}

// Mods packed as "BepInEx/plugins/..." would otherwise land in BepInEx/plugins/BepInEx/plugins.
// The BepInEx package itself is claimed earlier by Vortex's own installer (priority 10).
async function testBepInExFolder(files, gameId) {
  return { supported: gameId === GAME_ID && files.some(isBepInExFile), requiredFiles: [] };
}

async function installBepInExFolder(files) {
  const instructions = files.filter(isBepInExFile).map((file) => ({
    type: "copy",
    source: file,
    destination: path.join(...segmentsOf(file).slice(bepinexIndex(file) + 1)),
  }));
  instructions.push({ type: "setmodtype", value: "bepinex-root" });
  return { instructions };
}

function main(context) {
  context.requireExtension("modtype-bepinex");

  context.registerGame({
    id: GAME_ID,
    name: "20 Minutes Till Dawn",
    mergeMods: true,
    queryPath: () => util.GameStoreHelper.findByAppId([STEAM_ID]).then((game) => game.gamePath),
    queryModPath: () => path.join("BepInEx", "plugins"),
    logo: "gameart.png",
    executable: () => EXE,
    requiredFiles: [EXE, "UnityPlayer.dll"],
    setup: (discovery) =>
      fs.ensureDirWritableAsync(path.join(discovery.path, "BepInEx", "plugins")),
    environment: { SteamAPPId: STEAM_ID },
    details: { steamAppId: Number(STEAM_ID) },
  });

  context.registerModType(
    MODTYPE_GAME_DLL,
    90,
    (gameId) => gameId === GAME_ID,
    () => {
      const discovery = context.api.getState().settings.gameMode.discovered[GAME_ID];
      return discovery?.path ? path.join(discovery.path, MANAGED) : undefined;
    },
    () => util.toBlue(async () => false)(), // only set by the installer below
    { name: "Replaces game code (Assembly-CSharp.dll)" },
  );

  context.registerInstaller(
    `${GAME_ID}-assembly`,
    24,
    util.toBlue(testGameDll),
    util.toBlue(installGameDll),
  );

  context.registerInstaller(
    `${GAME_ID}-bepinex-folder`,
    25,
    util.toBlue(testBepInExFolder),
    util.toBlue(installBepInExFolder),
  );

  context.once(() => {
    context.api.ext.bepinexAddGame?.({
      gameId: GAME_ID,
      autoDownloadBepInEx: true,
      architecture: "x64",
      bepinexVersion: "5.4.23", // newest 5.4.23.x; Nexus only hosts up to 5.4.22
      forceGithubDownload: true,
    });
  });

  return true;
}

module.exports = { default: main };
