$(document).ready(function () {
  console.log("FM Service App Loaded ✅");

  // ===============================
  // Register Page – Password Validation
  // ===============================
  $("#password").on("keyup", function () {
    let val = $(this).val();
    $("#lower").text(
      /[a-z]/.test(val) ? "✔ Lowercase letter" : "❌ Lowercase letter"
    );
    $("#upper").text(
      /[A-Z]/.test(val) ? "✔ Uppercase letter" : "❌ Uppercase letter"
    );
    $("#number").text(/\d/.test(val) ? "✔ Number" : "❌ Number");
    $("#special").text(
      /[@#$%^&*!]/.test(val) ? "✔ Special character" : "❌ Special character"
    );
    $("#length").text(
      val.length >= 8 && val.length <= 20 ? "✔ Length ok" : "❌ Length (8-20)"
    );
  });

  $("#registerForm").on("submit", function (e) {
    if ($("#password").val() !== $("#confirmPassword").val()) {
      e.preventDefault();
      alert("Passwords do not match!");
    }
  });

  // ===============================
  // Payments Page – 3 Minute Timer
  // ===============================
  $("#paymentForm").on("submit", function (e) {
    if (!$("#paymentForm").length) return; // only run if on page
    e.preventDefault();

    $(this).hide();
    $("#timerSection").show();

    let totalSeconds = 180; // 3 minutes
    function updateTimer() {
      let min = Math.floor(totalSeconds / 60);
      let sec = totalSeconds % 60;
      $("#countdown").text(min + "m " + sec + "s remaining");
      if (totalSeconds > 0) {
        totalSeconds--;
        setTimeout(updateTimer, 1000);
      } else {
        $("#countdown").text("✅ Payment completed successfully!");
      }
    }
    updateTimer();
  });

  // ===============================
  // Claims Page – Step Navigation
  // ===============================
  $("#startClaims").on("click", function () {
    $("#claimsIntro").hide();
    $("#claimsForm").show();
  });

  $("#claimSubmitForm").on("submit", function (e) {
    if (!$("#claimSubmitForm").length) return;
    e.preventDefault();
    $("#claimsForm").hide();
    $("#claimSuccess").show();
  });

  // ===============================
  // Contact Page – Form Simulation
  // ===============================
  $("#contactForm").on("submit", function (e) {
    if (!$("#contactForm").length) return;
    e.preventDefault();
    $(this).hide();
    $("#contactSuccess").show();
  });
});
