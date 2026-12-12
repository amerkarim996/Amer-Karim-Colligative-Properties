// Amer Karim Colligative Properties - boiling point elevation, freezing point depression and osmotic pressure, with
// the van't Hoff factor for electrolytes, all from the molality of the solution (no DOM)
(function (root) {
  'use strict';

  var R = 8.314;      // J per mol per kelvin
  var KB_WATER = 0.512;
  var KF_WATER = 1.86;

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }
  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // molality from a mass of solute in a mass of solvent
  function molality(opts) {
    var o = opts || {};
    var mass = positive(o.soluteMassG, 'كتلة المذاب');
    var molarMass = positive(o.molarMass, 'الكتلة المولية للمذاب');
    var solventKg = positive(o.solventMassKg, 'كتلة المذيب');
    return { molality: mass / molarMass / solventKg, moles: mass / molarMass, solventMassKg: solventKg };
  }

  function factor(opts) {
    var i = opts && opts.vanTHoff !== undefined ? num(opts.vanTHoff, 'معامل فانت هوف') : 1;
    if (i < 1) throw new Error('معامل فانت هوف لازم يكون واحد أو أكبر');
    return i;
  }

  // boiling point elevation: dTb = i Kb m
  function boiling(opts) {
    var o = opts || {};
    var m = positive(o.molality, 'المولالية');
    var kb = o.kb === undefined ? KB_WATER : positive(o.kb, 'ثابت ارتفاع الغليان');
    var i = factor(o);
    var rise = i * kb * m;
    return { elevation: rise, boilingPointC: 100 + rise, molality: m, kb: kb, vanTHoff: i };
  }

  // freezing point depression: dTf = i Kf m
  function freezing(opts) {
    var o = opts || {};
    var m = positive(o.molality, 'المولالية');
    var kf = o.kf === undefined ? KF_WATER : positive(o.kf, 'ثابت انخفاض التجمد');
    var i = factor(o);
    var drop = i * kf * m;
    return { depression: drop, freezingPointC: -drop, molality: m, kf: kf, vanTHoff: i };
  }

  // osmotic pressure: pi = i M R T. With the concentration in mol per litre and R in J per mol per kelvin the product
  // comes out in joules per litre, and one joule per litre is one kilopascal
  function osmotic(opts) {
    var o = opts || {};
    var m = positive(o.molarity, 'التركيز المولاري');
    var t = num(o.temperatureK, 'درجة الحرارة بالكلفن');
    if (t <= 0) throw new Error('درجة الحرارة لازم تكون أكبر من الصفر المطلق');
    var i = factor(o);
    var kPa = i * m * R * t;
    return { pressureKPa: kPa, pressureAtm: kPa / 101.325, molarity: m, temperatureK: t, vanTHoff: i };
  }

  var api = {
    R: R,
    KB_WATER: KB_WATER,
    KF_WATER: KF_WATER,
    molality: molality,
    boiling: boiling,
    freezing: freezing,
    osmotic: osmotic
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Colligative = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);