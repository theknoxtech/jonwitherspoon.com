const ML = 'https://learn.microsoft.com/';
const D1 = 1, D2 = 2, D3 = 3, D4 = 4, D5 = 5;
const Q = [];
/* Checks shared by add() and addo(): unique id, id inside its domain range, https link. */
function checkRecord(id, d, l, list, listName) {
  if (!Number.isInteger(id) || !(id > d * 1000 && id < d * 1000 + 1000)) throw new Error('id ' + id + ' is outside the range for domain D' + d);
  if (Q.some(x => x.id === id)) throw new Error('duplicate id ' + id);
  if (typeof l !== 'string' || !l.startsWith('https://')) throw new Error('id ' + id + ': missing https link');
  if (!Array.isArray(list) || !list.length) throw new Error('id ' + id + ': empty ' + listName + ' list');
}
// add(id, domain, topic, question, [correct answers...], [wrong answers...], explanation, link)
function add(id, d, t, q, correct, wrong, e, l) {
  checkRecord(id, d, l, correct, 'correct');
  if (!Array.isArray(wrong) || !wrong.length) throw new Error('id ' + id + ': empty wrong list');
  Q.push({ id, d, t, q, c: correct, w: wrong, e, l });
}
// addo(id, domain, topic, question, [steps in order], [extra steps that do not belong], [notes per step], explanation, link)
// notes may be [] or left out; if given, it needs exactly one string per step.
function addo(id, d, t, q, steps, extra, notes, e, l) {
  checkRecord(id, d, l, steps, 'steps');
  if (notes === undefined || notes === null) notes = [];
  if (!Array.isArray(notes) || (notes.length && (notes.length !== steps.length || !notes.every(n => typeof n === 'string')))) {
    throw new Error('id ' + id + ': notes must be empty or hold one string per step (' + steps.length + ' steps)');
  }
  Q.push({ id, d, t, q, type: 'order', steps, extra, notes, e, l });
}
