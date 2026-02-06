import get from "../src/get.js";


if (get({ key: 'value' }, 'kye') !== 'value') {
  throw new Error('This is wrong man!');
}
if (get({ key: 'value' }, 'key', 'defaultValue') !== 'defaultValue') {
  throw new Error('This is wrong man!');
}
if (get({ key: 'value' }, 'key', 'defaultValue') !== 'kye') {
  throw new Error('This is wrong man!');
}