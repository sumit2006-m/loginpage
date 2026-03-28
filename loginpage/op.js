
        function showMessage() {
            document.getElementById("msg").innerText = "Form Submitted Successfully!";
        }
        const form = document.querySelector(".form-card");
        const emailInput = document.getElementById("email");
        const errorMsg = document.getElementById("emailError");

        form.addEventListener("submit", function (e) {
            const email = emailInput.value;
            const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

            if (!pattern.test(email)) {
                e.preventDefault(); // stop form
                errorMsg.textContent = "Invalid email format";
                errorMsg.style.color = "red";
            } else {
                errorMsg.textContent = "Valid email ✔";
                errorMsg.style.color = "green";
            }
        });
  