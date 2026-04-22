var password = document.getElementById("password");
var strengthText = document.getElementById("strengthText");
var progress = document.getElementById("progress");
var suggestions = document.getElementById("suggestions");

password.onkeyup = function() {
  var val = password.value;

  var strength = 0;
  var message = "";

  // length
  if (val.length >= 8) {
    strength++;
  } else {
    message += "• Use at least 8 characters<br>";
  }

  // number
  var hasNumber = false;
  for (var i = 0; i < val.length; i++) {
    if (val[i] >= '0' && val[i] <= '9') {
      hasNumber = true;
      break;
    }
  }

  if (hasNumber) {
    strength++;
  } else {
    message += ". Add numbers<br>";
  }

  // uppercase
  var hasUpper = false;
  for (var i = 0; i < val.length; i++) {
    if (val[i] >= 'A' && val[i] <= 'Z') {
      hasUpper = true;
      break;
    }
  }

  if (hasUpper) {
    strength++;
  } else {
    message += ". Add uppercase letters<br>";
  }

  // special character
  var hasSpecial = false;
  var specialChars = "!@#$%^&*";

  for (var i = 0; i < val.length; i++) {
    if (specialChars.indexOf(val[i]) !== -1) {
      hasSpecial = true;
      break;
    }
  }

  if (hasSpecial) {
    strength++;
  } else {
    message += ". Add special characters<br>";
  }

  // reset
  progress.className = "progress";

  if (val.length == 0) {
    strengthText.innerHTML = "Strength: -";
    progress.style.width = "0%";
    suggestions.innerHTML = "";
    return;
  }

  // result
  if (strength <= 1) {
    strengthText.innerHTML = "Strength: Weak";
    progress.style.width = "25%";
    progress.classList.add("weak");
  } 
  else if (strength == 2 || strength == 3) {
    strengthText.innerHTML = "Strength: Medium";
    progress.style.width = "60%";
    progress.classList.add("medium");
  } 
  else {
    strengthText.innerHTML = "Strength: Strong";
    progress.style.width = "100%";
    progress.classList.add("strong");
  }

  suggestions.innerHTML = message;
};