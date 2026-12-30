/* Legacy compatibility: reviews are now direct Google Maps links. */
(function () {
  window.AlexanderLiveReviews = { apply: function () {}, refresh: function () { return Promise.resolve(false); } };
})();
