import { registerSettings, getConfig } from "./settings.js";
import { hitDetection } from "./hit-detection.js";
import { missController } from "./miss-controller.js";
Hooks.once("init", registerSettings);
Hooks.once("ready", () => {
    if (game.system.id !== "sfrpg") return;
    if (!game.modules.get("autoanimations")?.active || !game.modules.get("sequencer")?.active) {
        console.warn("[Starfinder Sync] Required modules are not active.");
        return;
    }
    const key = "starfinderAASync";
    if (globalThis[key]) {
        console.warn("[Starfinder Sync] Already registered; reload without running the old macro.");
        return;
    }
    const sync = {name: "Starfinder Sync for Automated Animations", version: "1.0.0", get config() {return getConfig();}, hooks: []};
    const register = (event, callback) => sync.hooks.push({event, id: Hooks.on(event, callback)});
    register("aa.preDataSanitize", (handler, data) => {
        const config = getConfig();
        if (config.enabled && config.hitDetection.enabled) hitDetection(handler, data, config);
    });
    register("preCreateSequencerEffect", data => {
        const config = getConfig();
        if (config.enabled && config.missController.enabled) missController(data, config);
    });
    globalThis[key] = sync;
    console.info("[Starfinder Sync] v1.0.0 active", sync);
});
