let form = document.getElementById("reviewForm");
let container = document.getElementById("reviewsContainer");
let message = document.getElementById("message");
let btn = document.getElementById("submitBtn");

// نحفظ الريفيوهات هنا بشكل منظم
let reviews = [];

// تحميل البيانات من localStorage
window.addEventListener("DOMContentLoaded", function () {
  let saved = localStorage.getItem("reviews");

  if (saved) {
    reviews = JSON.parse(saved);
    renderReviews();
  }

  btn.addEventListener("mouseover", function () {
    btn.style.background = "darkorange";
    btn.style.color = "white";
  });

  btn.addEventListener("mouseout", function () {
    btn.style.background = "orange";
    btn.style.color = "white";
  });
});

// عرض الريفيوهات
function renderReviews() {
  container.innerHTML = "";

  reviews.forEach((rev, index) => {
    let stars = "⭐".repeat(rev.rating);

    let reviewDiv = document.createElement("div");
    reviewDiv.classList.add("review");

    reviewDiv.innerHTML = `
            <div class="card border-warning mb-3" style="max-width: 400px;">
                <div class="card-body">

                    <h5 class="card-title">${rev.name}</h5>

                    <p class="text-warning">${stars}</p>

                    <p class="card-text">${rev.comment}</p>

                    <button class="btn btn-danger btn-sm delete-btn mt-2" data-index="${index}">
                        Delete
                    </button>

                </div>
            </div>
        `;

    container.appendChild(reviewDiv);
  });
}

// إضافة Review
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("username").value;
  let rating = document.getElementById("rating").value;
  let comment = document.getElementById("comment").value;

  reviews.push({ name, rating, comment });

  localStorage.setItem("reviews", JSON.stringify(reviews));

  renderReviews();

  message.textContent = "Review added successfully!";
  message.style.color = "green";

  form.reset();
});

// حذف Review
container.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    let index = e.target.getAttribute("data-index");

    reviews.splice(index, 1);

    localStorage.setItem("reviews", JSON.stringify(reviews));

    renderReviews();
  }
});
