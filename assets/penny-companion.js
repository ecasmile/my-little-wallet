/* Penny Companion Controller
 * Standalone, opt-in module for My Little Wallet.
 * It does not read, write, or migrate wallet data or localStorage.
 * Not loaded by index.html yet; connect only after the verified artwork pack is ready.
 */
(function (window, document) {
  'use strict';

  const ART = './assets/penny/verified/';
  const EXPRESSIONS = {
    happy: ART + 'penny_01_happy.png',
    winking: ART + 'penny_02_winking.png',
    confused: ART + 'penny_03_confused.png',
    crying: ART + 'penny_04_crying.png',
    sleepy: ART + 'penny_05_sleepy.png',
    celebration: ART + 'penny_06_star_celebration.png',
    love: ART + 'penny_07_love.png',
    worried: ART + 'penny_08_worried.png',
    waving: ART + 'penny_09_waving.png',
    winner: ART + 'penny_10_winner.png',
    comforting: ART + 'penny_11_comforting.png',
    studying: ART + 'penny_12_studying.png'
  };

  const REACTIONS = {
    welcome:      ['waving', 'Welcome back. Let’s take things one little step at a time.'],
    income:       ['happy', 'A little income update. Nice work keeping track.'],
    savings:      ['love', 'You gave your savings a little care today. Every deposit counts.'],
    goal:         ['winner', 'You reached a savings milestone. That is something to be proud of.'],
    billPaid:     ['happy', 'One bill taken care of. You can breathe a little easier.'],
    reports:      ['studying', 'Let’s look at the numbers gently and see what they can teach us.'],
    overspending: ['worried', 'This month may feel tight, but one difficult number does not define you.'],
    comfort:      ['comforting', 'It is okay to pause. Your money journey does not need to be perfect.'],
    confusion:    ['confused', 'Let’s slow down and check the details together.'],
    rest:         ['sleepy', 'You have done enough for now. Rest is part of the plan too.'],
    celebration:  ['celebration', 'Look at you making progress. Let’s celebrate this little win.']
  };

  let initialized = false;
  let current = 'waving';

  function paint(expression, message) {
    const src = EXPRESSIONS[expression] || EXPRESSIONS.waving;
    const images = document.querySelectorAll('[data-penny-image], #home .penny-welcome-picture img');
    images.forEach(function (img) {
      if (!img.dataset.pennyFallback) img.dataset.pennyFallback = img.getAttribute('src') || '';
      img.onerror = function () {
        img.onerror = null;
        if (img.dataset.pennyFallback) img.src = img.dataset.pennyFallback;
      };
      img.src = src;
      img.dataset.pennyExpression = expression;
    });

    if (message) {
      document.querySelectorAll('[data-penny-message], #pennyHomeMessage').forEach(function (node) {
        node.textContent = message;
        node.classList.remove('penny-message-pop');
        void node.offsetWidth;
        node.classList.add('penny-message-pop');
      });
    }
    current = expression;
    return { expression: expression, message: message || '' };
  }

  const api = {
    init: function () {
      initialized = true;
      return paint('welcome', REACTIONS.welcome[1]);
    },
    react: function (eventName, customMessage) {
      const reaction = REACTIONS[eventName] || REACTIONS.welcome;
      return paint(reaction[0], customMessage || reaction[1]);
    },
    set: function (expression, message) {
      return paint(expression, message || '');
    },
    getCurrent: function () {
      return current;
    },
    isInitialized: function () {
      return initialized;
    },
    expressions: Object.keys(EXPRESSIONS)
  };

  window.PennyCompanion = api;
})(window, document);
