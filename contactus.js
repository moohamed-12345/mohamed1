
  const form = document.querySelector(".contactus");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // get input values
  const name = document.querySelector('input[type="text"]').value;
  const email = document.querySelector('input[type="email"]').value;
  const message = document.querySelector("textarea").value;

  // validation
  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields");
    return;
  }

  // success message
  alert("Message sent successfully!");

  // clear form
  form.reset();
});
