const savedIds = JSON.parse(localStorage.getItem("savedPhotos")) || [];
const savedCount = document.querySelector("#savedCount");

savedCount.textContent = savedIds.length;

const themeBtn = document.querySelector("#themeBtn");

// Switch between light mode and dark mode.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

if (document.querySelector("#photoList")) {

const photoList = document.querySelector("#photoList");
const count = document.querySelector("#count");
const searchBox = document.querySelector("#searchBox");

let activeCategory = "All";
let query = "";

// Create the HTML for one photo card.
function cardHTML(photo) {
  const isSaved = savedIds.includes(photo.id);

  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img
          src="${photo.image}"
          class="card-img-top"
          alt="${photo.alt}">

        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${photo.title}</h3>
          <p>${photo.category}</p>
          <p>${photo.description}</p>

          <div class="d-flex flex-wrap gap-2 mt-auto">
            <a class="btn-subtle theme-secondary" href="${photo.category === "Portrait" ? "detail.html#portrait" : "detail.html"}">
              Details
            </a>

            <button
              type="button"
              class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}"
              data-id="${photo.id}"
              aria-pressed="${isSaved}">
              ${isSaved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

// Show the matching cards and update the result count.
function renderPhotos(list) {
  if (list.length === 0) {
    photoList.innerHTML = "<p>No photographs match your search.</p>";
  } else {
    photoList.innerHTML = list.map(cardHTML).join("");
  }

  count.textContent = `Showing ${list.length} of ${photos.length} photographs`;
}

// Filter photographs by category and search text.
function update() {
  const shown = photos.filter(photo =>
    (activeCategory === "All" || photo.category === activeCategory) &&
    photo.title.toLowerCase().includes(query)
  );

  renderPhotos(shown);
}

// Save or remove a photo when its button is clicked.
photoList.addEventListener("click", event => {
  const button = event.target.closest(".save-btn");

  if (!button) return;

  const id = Number(button.dataset.id);
  const savedIndex = savedIds.indexOf(id);

  if (savedIndex === -1) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIndex, 1);
  }

      localStorage.setItem("savedPhotos", JSON.stringify(savedIds));
  savedCount.textContent = savedIds.length;

  const isSaved = savedIds.includes(id);
  button.classList.toggle("is-saved", isSaved);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", isSaved);
});

// Change the selected category.
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".filter-btn").forEach(filterButton => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", isActive);
    });

    update();
  });
});

// Update the results while the user types.
searchBox.addEventListener("input", event => {
  query = event.target.value.toLowerCase();
  update();
});

// Show all photographs when the page first loads.
update();

}

const form = document.querySelector("#contactForm");

if (form) {
  const message = document.querySelector("#message");
  const messageCount = document.querySelector("#messageCount");
  const confirmBox = document.querySelector("#confirmBox");

  // Show an error message under a field.
  function showError(input, errorMessage) {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    document.querySelector(`#${input.id}Feedback`).textContent = errorMessage;
  }

  // Remove a field's error message.
  function clearError(input) {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    document.querySelector(`#${input.id}Feedback`).textContent = "";
  }

  // Check whether a required field is valid.
  function checkField(input) {
    clearError(input);

    if (input.validity.valueMissing) {
      const errorMessage = input.type === "checkbox"
        ? "Please tick this box."
        : "This field is required.";

      showError(input, errorMessage);
      return false;
    }

    if (input.validity.typeMismatch) {
      showError(input, "Please enter a valid email address.");
      return false;
    }

    return true;
  }

  // Update the character count as the user types.
  message.addEventListener("input", () => {
    messageCount.textContent = `${message.value.length} / 500 characters`;
  });

  // Check the form and show a confirmation message.
  form.addEventListener("submit", event => {
    event.preventDefault();

    let allGood = true;

    form.querySelectorAll("[required]").forEach(field => {
      if (!checkField(field)) {
        allGood = false;
      }
    });

    if (!allGood) {
      confirmBox.classList.add("d-none");
      form.querySelector(".is-invalid").focus();
      return;
    }

    const firstName = document.querySelector("#firstName");

    confirmBox.textContent = `Thanks, ${firstName.value}! The form was completed successfully.`;
    confirmBox.classList.remove("d-none");

    form.reset();
    messageCount.textContent = "0 / 500 characters";
  });

  // Recheck fields that already show an error.
  form.addEventListener("input", event => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });

  // Recheck the topic and checkbox when their values change.
  form.addEventListener("change", event => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });
}

const readMoreBtn = document.querySelector("#readMoreBtn");

// Show or hide the additional reflection text.
if (readMoreBtn) {
  const moreText = document.querySelector("#moreText");

  readMoreBtn.addEventListener("click", () => {
    const isHidden = moreText.hidden;

    moreText.hidden = !isHidden;
    readMoreBtn.textContent = isHidden ? "Show less" : "Read more";
    readMoreBtn.setAttribute("aria-expanded", isHidden);
  });
}