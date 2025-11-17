const { test } = require('node:test');
const assert = require('node:assert');
const { convert_number } = require('./convert_number.js');

test('Convierte I a 1', () => {
    assert.equal(convert_number("I"), "1");
});

test('Convierte V a 5', () => {
    assert.equal(convert_number("V"), "5");
});
