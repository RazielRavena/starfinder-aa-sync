export const MODULE_ID = "starfinder-aa-sync";
const definitions = {
  "enabled": {
    "default": true,
    "scope": "world"
  },
  "hitDetection": {
    "default": true,
    "scope": "world"
  },
  "criticalShake": {
    "default": true,
    "scope": "world"
  },
  "strengthMultiplier": {
    "default": 5,
    "scope": "world",
    "range": {
      "min": 1,
      "max": 10,
      "step": 0.5
    }
  },
  "durationMultiplier": {
    "default": 1.5,
    "scope": "world",
    "range": {
      "min": 1,
      "max": 3,
      "step": 0.1
    }
  },
  "missController": {
    "default": true,
    "scope": "world"
  },
  "rangedMin": {
    "default": 0.75,
    "scope": "world",
    "range": {
      "min": 0.5,
      "max": 3,
      "step": 0.05
    }
  },
  "rangedMax": {
    "default": 1.45,
    "scope": "world",
    "range": {
      "min": 0.5,
      "max": 3,
      "step": 0.05
    }
  },
  "meleeMin": {
    "default": 1.25,
    "scope": "world",
    "range": {
      "min": 0.5,
      "max": 3,
      "step": 0.05
    }
  },
  "meleeMax": {
    "default": 1.75,
    "scope": "world",
    "range": {
      "min": 0.5,
      "max": 3,
      "step": 0.05
    }
  },
  "notifications": {
    "default": false,
    "scope": "client"
  },
  "debug": {
    "default": false,
    "scope": "client"
  }
};
export function registerSettings() {
    for (const [key, definition] of Object.entries(definitions)) {
        game.settings.register(MODULE_ID, key, {
            ...definition,
            name: `SFAS.Settings.${key}.Name`,
            hint: `SFAS.Settings.${key}.Hint`,
            config: true,
            type: typeof definition.default === "boolean" ? Boolean : Number,
            requiresReload: false
        });
    }
}
export function getConfig() {
    const get = key => game.settings.get(MODULE_ID, key);
    const bounds = (minKey, maxKey) => {
        const read = key => {
            const d = definitions[key];
            const v = Number(get(key));
            return Number.isFinite(v) ? Math.max(d.range.min, Math.min(d.range.max, v)) : d.default;
        };
        const a = read(minKey), b = read(maxKey);
        return {minMultiplier: Math.min(a,b), maxMultiplier: Math.max(a,b)};
    };
    return {
        enabled: get("enabled"), debug: get("debug"),
        hitDetection: {enabled: get("hitDetection"), notifications: get("notifications")},
        criticalShake: {enabled: get("criticalShake"), strengthMultiplier: get("strengthMultiplier"), durationMultiplier: get("durationMultiplier")},
        missController: {enabled: get("missController"), ranged: bounds("rangedMin", "rangedMax"), melee: bounds("meleeMin", "meleeMax")}
    };
}
