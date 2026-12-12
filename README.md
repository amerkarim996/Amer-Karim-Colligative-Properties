# Amer Karim - Colligative Properties

An Arabic study tool for the solutions chapter of the Thanawiya Amma chemistry course: the rise in boiling point, the drop in freezing point and the osmotic pressure of a solution, with the van't Hoff factor for electrolytes.

**Live page:** https://amerkarim996.github.io/Amer-Karim-Colligative-Properties/

## What it does

- **Molality from masses.** The mass of solute, its molar mass and the mass of solvent give the molality and the moles.
- **Boiling and freezing.** The molality, the two constants and the van't Hoff factor give the boiling point elevation, the new boiling point, the freezing point depression and the new freezing point.
- **Osmotic pressure.** A molarity and a temperature give the pressure in kilopascals and in atmospheres.

## The chemistry

    molality m = moles of solute / kilograms of solvent
    dTb = i Kb m            Kb for water is 0.512 per molal
    dTf = i Kf m            Kf for water is 1.86 per molal
    pi  = i M R T           R is 8.314 J per mol per kelvin

The van't Hoff factor counts the particles an electrolyte breaks into, so half a molal of sodium chloride freezes like one molal of sugar. With the concentration in mol per litre and R in joules, the osmotic pressure comes out in joules per litre, which is the same as kilopascals: a 0.1 molar solution at 298 K gives 247.8 kPa, about 2.4 atmospheres.

## Running it

Open `index.html` in a browser. Nothing to install, no network calls, no tracking. The formulas live in `lib.js` and run unchanged in the browser and in Node.

```bash
npm test
```

## Tests

Eleven tests in `test/colligative.test.js` with the built-in `node:test` runner: molality from masses, the 0.512 degree rise for a molal solution, the 1.86 degree drop, salt at half a molal matching sugar at one, the constants for another solvent, the 247.8 kPa of a 0.1 molar solution at 298 K in kilopascals and atmospheres, the pressure doubling with the factor and with the concentration, a glucose solution worked from its masses through to both new temperatures, the input checks in Arabic, the library loaded in a bare context with no `module` object, and that the page loads the same library the tests run.

## Licence

MIT, see `LICENSE`.