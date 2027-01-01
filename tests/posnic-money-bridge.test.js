'use strict';

const test = require('node:test');
const assert = require('node:assert');
const CaptainMoney = require('../frontend/static/script/js/core/captain-money.js');
const { attach } = require('../frontend/static/script/js/core/posnic-money.js');

test('attachPosnicMoney wires formatMoneyAmount and formatMoney', () => {
  const PosnicPro = {
    local: {
      get(key) {
        if (key === 'currencySign') return '₹';
        if (key === 'branch_id_set') return 'b1';
        if (key === 'checkout_digits_b1') return '2';
        return '';
      },
    },
  };
  attach(PosnicPro, CaptainMoney);
  assert.equal(typeof PosnicPro.formatMoneyAmount, 'function');
  assert.equal(typeof PosnicPro.formatMoney, 'function');
  assert.equal(PosnicPro.moneyDigits(), 2);
  assert.match(PosnicPro.formatMoneyAmount(8.5), /8\.50/);
  assert.match(PosnicPro.formatMoney(8.5), /₹/);
});