(function(){
  const HEADWAY_BOOKING_URL = "https://care.headway.co/providers/zakiyyah-muhsin-fall?utm_source=pem&utm_medium=direct_link&utm_campaign=75281";
  document.querySelectorAll('[data-booking-link]').forEach(el=>el.setAttribute('href', HEADWAY_BOOKING_URL));
  document.querySelectorAll('[data-booking-text]').forEach(el=>el.textContent = HEADWAY_BOOKING_URL);
})();