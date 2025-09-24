function moveToNext(current, nextFieldId, maxLength) {
  const input = document.getElementById(current);
  input.addEventListener('input', function() {
    if (this.value.length >= maxLength) {
      document.getElementById(nextFieldId).focus();
    }
  });
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      document.getElementById(nextFieldId).focus();
      e.preventDefault();
    }
  });
}

window.onload = function() {
  moveToNext('day', 'month', 2);
  moveToNext('month', 'year', 2);

  // When Enter is pressed in the year field, calculate age
  document.getElementById('year').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      calculateAge();
      e.preventDefault();
    }
  });
};

function calculateAge() {
  const day = parseInt(document.getElementById('day').value, 10);
  const month = parseInt(document.getElementById('month').value, 10);
  const year = parseInt(document.getElementById('year').value, 10);

  if (!day || !month || !year) {
    document.getElementById('result').textContent = "Please enter your full date of birth.";
    return;
  }

  const dob = new Date(year, month - 1, day);
  const today = new Date();

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    // Get days in previous month
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById('result').textContent = 
    `Your age is: ${years} years, ${months} months, ${days} days.`;
}