import { criticalShake } from "./critical-shake.js";
export function hitDetection(handler, animationData, config) {
    try {
        if (handler.systemId !== "sfrpg" || handler.isActiveEffect) return;
        const roll = handler.workflow?.roll;
        if (!roll) return;
        const defense = roll.options?.rollOptions?.actionTarget;
        if (!["eac", "kac", "kac8", "ac5", "ac15"].includes(defense)) return;
        const natural = roll.dice?.find(d => d.faces === 20)?.results?.find(r => r.active !== false)?.result;
        const total = Number(roll.total);
        if (natural == null || !Number.isFinite(total)) return;
        const targets = Array.from(handler.allTargets ?? []);
        if (!targets.length) return;
        const hitTargets = [], results = [];
        for (const target of targets) {
            const attributes = target.actor?.system?.attributes;
            const ac = defense === "ac5" ? 5 : defense === "ac15" ? 15 : defense === "eac" ? attributes?.eac?.value : attributes?.kac?.value;
            if (ac == null) return;
            const finalDefense = Number(ac) + (defense === "kac8" ? 8 : 0);
            if (!Number.isFinite(finalDefense)) return;
            const hit = natural === 1 ? false : natural === 20 ? true : total >= finalDefense;
            if (hit) hitTargets.push(target);
            results.push({target: target.name, natural, total, defenseType: defense, defense: finalDefense, result: hit ? "HIT" : "MISS"});
        }
        handler.playOnMiss = true;
        handler.hitTargets = hitTargets;
        handler.hitTargetsId = hitTargets.map(t => t.id);
        criticalShake(handler, animationData, natural, hitTargets, config);
        if (config.debug) {
            console.groupCollapsed("[Starfinder Sync — Hit Detection] " + handler.itemName);
            console.table(results);
            console.log("Corrected handler:", {defenseType: defense, playOnMiss: handler.playOnMiss, hitTargets, hitTargetsId: handler.hitTargetsId, natural20: natural === 20});
            console.groupEnd();
        }
        if (config.hitDetection.notifications) ui.notifications.info(game.i18n.format("SFAS.HitNotification", {hits: hitTargets.length, total: targets.length}));
    } catch (error) { console.error("[Starfinder Sync — Hit Detection]", error); }
}
