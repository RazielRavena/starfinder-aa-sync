export function missController(data, config) {
    try {
        if (data.moduleName !== "Automated Animations" || !data.missed) return;
        const source = data.source, target = data.target;
        if (!source || !target) return;
        if (![source.x, source.y, target.x, target.y].every(Number.isFinite)) return;
        const dx = target.x - source.x, dy = target.y - source.y;
        const distance = Math.hypot(dx, dy);
        if (distance === 0) return;
        const isMelee = String(data.file ?? "").startsWith("autoanimations.melee.");
        const settings = isMelee ? config.missController.melee : config.missController.ranged;
        const side = Math.random() < 0.5 ? -1 : 1;
        const gridSize = canvas.grid.size;
        const width = target.width || gridSize, height = target.height || gridSize;
        const perpendicularX = -dy / distance, perpendicularY = dx / distance;
        const edgeX = Math.abs(perpendicularX) > 0.000001 ? (width / 2) / Math.abs(perpendicularX) : Infinity;
        const edgeY = Math.abs(perpendicularY) > 0.000001 ? (height / 2) / Math.abs(perpendicularY) : Infinity;
        const edgeDistance = Math.min(edgeX, edgeY);
        const multiplier = settings.minMultiplier + Math.random() * (settings.maxMultiplier - settings.minMultiplier);
        const extraDistance = gridSize * Math.max(0, multiplier - 0.5);
        const deviation = edgeDistance + extraDistance;
        const offsetX = perpendicularX * deviation * side, offsetY = perpendicularY * deviation * side;
        const newOffset = {source: data.offset?.source ?? false, target: {x: offsetX, y: offsetY, gridUnits: false, local: false}};
        data.missed = false;
        data.offset = newOffset;
        const namedLocation = data.nameOffsetMap?.[data.name];
        if (namedLocation) {
            namedLocation.missed = false;
            namedLocation.offset = foundry.utils.deepClone(newOffset);
        }
        if (config.debug) console.log("[Starfinder Sync — Miss Controller]", {animation: data.file, type: isMelee ? "MELEE" : "RANGED", targetWidth: width, targetHeight: height, targetSize: Math.max(width, height), multiplier, edgeDistance, extraDistance, deviation, offsetX, offsetY});
    } catch (error) { console.error("[Starfinder Sync — Miss Controller]", error); }
}
