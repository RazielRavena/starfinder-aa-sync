export function criticalShake(handler, animationData, natural, hitTargets, config) {
    if (!config.criticalShake.enabled || natural !== 20 || !hitTargets.length) return;
    const motion = animationData.motion?.target;
    if (!motion?.enable || motion.type !== "shake") return;
    const strength = Number(motion.strength ?? 10);
    const duration = Number(motion.duration ?? 500);
    motion.strength = strength * config.criticalShake.strengthMultiplier;
    motion.duration = Math.round(duration * config.criticalShake.durationMultiplier);
    motion.onlyOnHit = true;
    if (config.debug) console.log("[Starfinder Sync — Critical Shake]", {
        item: handler.itemName, targets: hitTargets.map(t => t.name),
        strength: {original: strength, critical: motion.strength},
        duration: {original: duration, critical: motion.duration}
    });
}
