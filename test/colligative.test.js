const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../lib.js');

test('molality is the moles of solute in a kilogram of solvent', () => {
  const r = C.molality({ soluteMassG: 18, molarMass: 180, solventMassKg: 0.5 });
  assert.ok(Math.abs(r.molality - 0.2) < 1e-12, 'molality ' + r.molality);
  assert.ok(Math.abs(r.moles - 0.1) < 1e-12, 'moles ' + r.moles);
});

test('one molal in water raises the boiling point by 0.512 degrees', () => {
  const r = C.boiling({ molality: 1 });
  assert.ok(Math.abs(r.elevation - 0.512) < 1e-12, 'elevation ' + r.elevation);
  assert.ok(Math.abs(r.boilingPointC - 100.512) < 1e-12, 'boiling point ' + r.boilingPointC);
});

test('one molal in water drops the freezing point by 1.86 degrees', () => {
  const r = C.freezing({ molality: 1 });
  assert.ok(Math.abs(r.depression - 1.86) < 1e-12, 'depression ' + r.depression);
  assert.ok(Math.abs(r.freezingPointC + 1.86) < 1e-12, 'freezing point ' + r.freezingPointC);
});

test('an electrolyte counts its ions, so half a molal of salt freezes like one molal of sugar', () => {
  const salt = C.freezing({ molality: 0.5, vanTHoff: 2 });
  const sugar = C.freezing({ molality: 1, vanTHoff: 1 });
  assert.ok(Math.abs(salt.depression - 1.86) < 1e-12, 'salt ' + salt.depression);
  assert.ok(Math.abs(salt.depression - sugar.depression) < 1e-12);
  assert.ok(Math.abs(salt.freezingPointC + 1.86) < 1e-12);
});

test('the constants can be given for another solvent', () => {
  const r = C.boiling({ molality: 2, kb: 1.19 });
  assert.ok(Math.abs(r.elevation - 2.38) < 1e-12, 'elevation ' + r.elevation);
  const f = C.freezing({ molality: 2, kf: 5.12 });
  assert.ok(Math.abs(f.depression - 10.24) < 1e-12, 'depression ' + f.depression);
});

test('a 0.1 molar solution at 298 K pushes 247.8 kilopascals of osmotic pressure', () => {
  const r = C.osmotic({ molarity: 0.1, temperatureK: 298 });
  assert.ok(Math.abs(r.pressureKPa - 247.757) < 0.001, 'kPa ' + r.pressureKPa);
  assert.ok(Math.abs(r.pressureAtm - 2.4452) < 0.001, 'atm ' + r.pressureAtm);
});

test('the osmotic pressure doubles with the van t Hoff factor and with the concentration', () => {
  const base = C.osmotic({ molarity: 0.1, temperatureK: 300 });
  const salt = C.osmotic({ molarity: 0.1, temperatureK: 300, vanTHoff: 2 });
  const double = C.osmotic({ molarity: 0.2, temperatureK: 300 });
  assert.ok(Math.abs(salt.pressureKPa - 2 * base.pressureKPa) < 1e-9);
  assert.ok(Math.abs(double.pressureKPa - 2 * base.pressureKPa) < 1e-9);
});

test('a 0.2 molal solution of glucose boils at 100.10 and freezes at -0.37', () => {
  const m = C.molality({ soluteMassG: 18, molarMass: 180, solventMassKg: 0.5 });
  const b = C.boiling({ molality: m.molality });
  const f = C.freezing({ molality: m.molality });
  assert.ok(Math.abs(b.boilingPointC - 100.1024) < 1e-9, 'boiling ' + b.boilingPointC);
  assert.ok(Math.abs(f.freezingPointC + 0.372) < 1e-9, 'freezing ' + f.freezingPointC);
});

test('bad input is refused with an Arabic message', () => {
  assert.throws(() => C.molality({ soluteMassG: 0, molarMass: 180, solventMassKg: 1 }), /أكبر من صفر/);
  assert.throws(() => C.boiling({ molality: 0 }), /أكبر من صفر/);
  assert.throws(() => C.freezing({ molality: 1, vanTHoff: 0.5 }), /فانت هوف/);
  assert.throws(() => C.osmotic({ molarity: 0.1, temperatureK: 0 }), /الصفر المطلق/);
  assert.throws(() => C.osmotic({ molarity: 'abc', temperatureK: 300 }), /رقم/);
});

test('the library works in a bare context with no module object', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lib.js'), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  assert.strictEqual(typeof ctx.Colligative.boiling, 'function');
  assert.ok(Math.abs(ctx.Colligative.boiling({ molality: 2 }).elevation - 1.024) < 1e-12);
});

test('the page loads the same library the tests run', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.includes('lib.js'), 'the page must load lib.js');
  assert.ok(/Colligative\.(molality|boiling|freezing|osmotic)/.test(html), 'the page must call the library');
});