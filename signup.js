document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Read input values
  const facultyId = document.getElementById("facultyId").value.trim();
  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value;
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Empty field validation
  if (!facultyId || !name || !department || !email || !password || !confirmPassword) {
    alert("All fields are required");
    return;
  }

  // Email format validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Invalid email format");
    return;
  }

  // Password length
  if (password.length < 7) {
    alert("Password must be at least 7 characters long");
    return;
  }

  // Password should not contain faculty name
  if (password.toLowerCase().includes(name.toLowerCase())) {
    alert("Password should not contain faculty name");
    return;
  }

  // Password strength: letter + number + special character
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  if (!hasLetter || !hasNumber || !hasSpecial) {
    alert("Password must include letters, numbers, and special characters");
    return;
  }

  // Confirm password validation
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  // JSON validation (static data source)
  fetch("faculty.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Unable to load faculty data");
      }
      return response.json();
    })
    .then(data => {
      const exists = data.some(f => f.email === email);

      if (exists) {
        alert("Faculty already registered");
      } else {
        alert("Registration successful (static JSON validation)");
        document.getElementById("signupForm").reset();
      }
    })
    .catch(() => {
      alert("Error loading faculty data. Please run using Live Server.");
    });
});
