// js/core/rng.js — azar sencillo (mezclar, elegir).
window.App = window.App || {};

App.rng = {
  int: function (n) { return Math.floor(Math.random() * n); },
  pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  shuffle: function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  },
  // n elementos distintos al azar
  sample: function (arr, n) { return App.rng.shuffle(arr).slice(0, n); },
};
