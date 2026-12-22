# Starfinder Sync for Automated Animations

Version 1.0.0 | RazielRavena | MIT

## Installation

In Foundry Setup, open Add-on Modules > Install Module and enter this manifest URL:

https://github.com/RazielRavena/starfinder-aa-sync/releases/latest/download/module.json

Enable the module, Automated Animations and Sequencer in a Starfinder 1e world. Do not run the legacy macro.

## Configuration

Game Settings > Configure Settings > Starfinder Sync for Automated Animations.

- Hit detection: EAC, KAC, KAC + 8, AC 5 and AC 15.
- Critical shake: natural 20; requires an existing AA target shake. Default strength multiplier 5, duration multiplier 1.5.
- Miss controller: melee bounds 1.25–1.75; ranged bounds 0.75–1.45. Reversed bounds are sorted at runtime.
- World settings control visuals; client settings control debug and notifications (off by default).
- English and Brazilian Portuguese localization.

## Compatibility and limitations

Test environment reported by the developer: Foundry 14.371, SFRPG 14.0.2, Automated Animations 8.0.10, Sequencer 4.3.2. The 0.6.0 build passed GM and player tests. Version 1.0.0 retains its combat logic. AC15 and KAC+8 have not been specifically validated. Critical shake is a natural-20 visual effect, not rules-level critical confirmation. Saving throws, mechanical grenade scatter, damage automation and secondary impact correction are outside scope. Custom melee paths may be classified as ranged.

## License

MIT. See LICENSE. Dependencies and their assets are not distributed with this module. Independent community project.

AI-assisted development; no AI functionality at runtime.
