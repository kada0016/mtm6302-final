const STORAGE_KEY = "campusLostFoundItems";

const seedItems = [
  {
    id: crypto.randomUUID(),
    name: "Black Water Bottle",
    description: "Matte black insulated bottle with a small Algonquin sticker.",
    location: "Student Commons",
    date: "2026-08-11",
    status: "found",
    image: ""
  },
  {
    id: crypto.randomUUID(),
    name: "AirPods Case",
    description: "White AirPods case. Small scratch on the front.",
    location: "Library",
    date: "2026-08-09",
    status: "lost",
    image: ""
  },
  {
    id: crypto.randomUUID(),
    name: "Blue Hoodie",
    description: "Navy blue hoodie, size medium, with a small logo on the chest.",
    location: "Gym",
    date: "2026-08-06",
    status: "returned",
    image: ""
  }
];

let items = loadItems();

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];


function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : seedItems;
  } catch {
    return seedItems;
  }
}


function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}


function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}


function formatDate(date) {
  if (!date) return "No date";

  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(new Date(`${date}T12:00:00`));
}


function statusLabel(status) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}


function showView(view) {
  $$(".view").forEach(viewElement => {
    viewElement.classList.add("hidden");
  });

  const selectedView = $(`#${view}View`);

  if (selectedView) {
    selectedView.classList.remove("hidden");
  }

  $$(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.view === view
    );
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (view === "home") {
    renderListings();
  }
}


function renderListings() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const status = $("#statusFilter").value;
  const location = $("#locationFilter").value;
  const sort = $("#sortFilter").value;

  let filtered = items.filter(item => {
    const searchable = [
      item.name,
      item.description,
      item.location,
      item.status
    ].map(value =>
      String(value || "").toLowerCase()
    );

    const matchesQuery =
      !query ||
      searchable.some(value =>
        value.includes(query)
      );

    const matchesStatus =
      status === "all" ||
      item.status === status;

    const matchesLocation =
      location === "all" ||
      item.location === location;

    return (
      matchesQuery &&
      matchesStatus &&
      matchesLocation
    );
  });


  filtered.sort((a, b) => {
    const difference =
      new Date(b.date) - new Date(a.date);

    return sort === "newest"
      ? difference
      : -difference;
  });


  $("#resultCount").textContent =
    `${filtered.length} item${filtered.length === 1 ? "" : "s"}`;


  const grid = $("#listingGrid");

  $("#emptyState").classList.toggle(
    "hidden",
    filtered.length !== 0
  );


  grid.innerHTML = filtered.map(item => `
    <article class="card">

      <div class="card-image">

        ${item.image

      ? `<img 
              src="${escapeHTML(item.image)}" 
              alt="${escapeHTML(item.name)}"
            >`

      : `<span class="image-placeholder">
              ${escapeHTML(
        item.name.slice(0, 2).toUpperCase()
      )}
            </span>`
    }

      </div>


      <div class="card-body">

        <span class="badge ${escapeHTML(item.status)}">
          ${statusLabel(item.status)}
        </span>

        <h3>
          ${escapeHTML(item.name)}
        </h3>

        <p class="card-description">
          ${escapeHTML(item.description)}
        </p>


        <div class="meta">

          <span>
            ⌖ ${escapeHTML(item.location)}
          </span>

          <span>
            ◷ ${formatDate(item.date)}
          </span>

        </div>


        <div class="card-footer">

          <button
            class="small-button"
            data-action="view"
            data-id="${item.id}"
            type="button"
          >
            View details
          </button>


          ${item.status !== "returned"

      ? `<button
                class="small-button"
                data-action="return"
                data-id="${item.id}"
                type="button"
              >
                Returned
              </button>`

      : ""
    }


          <button
            class="small-button danger"
            data-action="delete"
            data-id="${item.id}"
            type="button"
          >
            Delete
          </button>

        </div>

      </div>

    </article>
  `).join("");


  $$("#listingGrid img").forEach(image => {

    image.addEventListener("error", () => {

      const placeholder =
        document.createElement("span");

      placeholder.className =
        "image-placeholder";

      placeholder.textContent =
        image.alt
          .slice(0, 2)
          .toUpperCase();

      image.parentElement
        .replaceChildren(placeholder);
    });

  });
}


function updateLocations() {
  const select = $("#locationFilter");

  const current = select.value;

  const locations = [
    ...new Set(
      items
        .map(item => item.location.trim())
        .filter(Boolean)
    )
  ].sort();


  select.innerHTML =
    `<option value="all">All locations</option>` +

    locations.map(location =>
      `<option value="${escapeHTML(location)}">
        ${escapeHTML(location)}
      </option>`
    ).join("");


  if (locations.includes(current)) {
    select.value = current;
  }
}


function openDetails(id) {

  const item = items.find(
    entry => entry.id === id
  );

  if (!item) return;


  $("#detailContent").innerHTML = `

    <div class="detail-card">

      <div class="detail-top">

        <div class="detail-image">

          ${item.image

      ? `<img
                src="${escapeHTML(item.image)}"
                alt="${escapeHTML(item.name)}"
              >`

      : `<span class="image-placeholder">
                ${escapeHTML(
        item.name.slice(0, 2).toUpperCase()
      )}
              </span>`
    }

        </div>


        <div class="detail-info">

          <span class="badge ${escapeHTML(item.status)}">
            ${statusLabel(item.status)}
          </span>


          <h1>
            ${escapeHTML(item.name)}
          </h1>


          <p class="detail-description">
            ${escapeHTML(item.description)}
          </p>


          <div class="detail-meta">

            <div>
              <strong>Location</strong>
              ${escapeHTML(item.location)}
            </div>

            <div>
              <strong>Date reported</strong>
              ${formatDate(item.date)}
            </div>

            <div>
              <strong>Status</strong>
              ${statusLabel(item.status)}
            </div>

          </div>


          <div class="detail-actions">

            ${item.status !== "returned"

      ? `<button
                  class="primary-button"
                  data-action="return"
                  data-id="${item.id}"
                  type="button"
                >
                  Mark as returned
                </button>`

      : ""
    }


            <button
              class="secondary-button"
              data-action="delete"
              data-id="${item.id}"
              type="button"
            >
              Delete listing
            </button>

          </div>

        </div>

      </div>

    </div>
  `;


  showView("detail");


  const image =
    $(".detail-image img");


  if (image) {

    image.addEventListener("error", () => {

      const placeholder =
        document.createElement("span");

      placeholder.className =
        "image-placeholder";

      placeholder.textContent =
        image.alt
          .slice(0, 2)
          .toUpperCase();

      image.parentElement
        .replaceChildren(placeholder);
    });

  }
}


function deleteItem(id) {

  const item = items.find(
    entry => entry.id === id
  );

  if (!item) return;


  if (
    !confirm(
      `Delete "${item.name}"? This cannot be undone.`
    )
  ) {
    return;
  }


  items = items.filter(
    entry => entry.id !== id
  );

  saveItems();

  updateLocations();

  showToast(
    "Listing deleted."
  );

  showView("home");
}


function markReturned(id) {

  const item = items.find(
    entry => entry.id === id
  );

  if (!item) return;


  item.status = "returned";

  saveItems();

  showToast(
    "Item marked as returned."
  );

  updateLocations();


  if (
    !$("#detailView")
      .classList
      .contains("hidden")
  ) {

    openDetails(id);

  } else {

    renderListings();

  }
}


function showToast(message) {

  const toast = $("#toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2400);
}


document.addEventListener("click", event => {

  const viewButton =
    event.target.closest("[data-view]");


  if (viewButton) {

    event.preventDefault();

    showView(
      viewButton.dataset.view
    );

    return;
  }


  const scrollButton =
    event.target.closest("[data-scroll]");


  if (scrollButton) {

    document
      .getElementById(
        scrollButton.dataset.scroll
      )
      ?.scrollIntoView({
        behavior: "smooth"
      });

    return;
  }


  const actionButton =
    event.target.closest("[data-action]");


  if (actionButton) {

    const {
      action,
      id
    } = actionButton.dataset;


    if (action === "view") {
      openDetails(id);
    }

    if (action === "return") {
      markReturned(id);
    }

    if (action === "delete") {
      deleteItem(id);
    }

  }
});


$("#itemForm").addEventListener("submit", event => {

  event.preventDefault();

  const formElement =
    event.currentTarget;

  const form =
    new FormData(formElement);

  const imageFile =
    form.get("image");


  function publishItem(imageData = "") {

    const item = {

      id: crypto.randomUUID(),

      name:
        form.get("name").trim(),

      description:
        form.get("description").trim(),

      location:
        form.get("location").trim(),

      date:
        form.get("date"),

      status:
        form.get("status"),

      image:
        imageData

    };


    items.unshift(item);


    try {

      saveItems();

    } catch (error) {

      items.shift();

      alert(
        "The image is too large. Please choose a smaller image."
      );

      return;
    }


    updateLocations();


    formElement.reset();


    $("#itemForm input[type=date]").value =
      new Date()
        .toISOString()
        .slice(0, 10);


    showToast(
      "Your listing has been published."
    );


    showView("home");
  }


  if (
    imageFile &&
    imageFile.size > 0
  ) {

    const reader =
      new FileReader();


    reader.onload = event => {

      const img =
        new Image();


      img.onload = () => {

        const canvas =
          document.createElement("canvas");


        const maxWidth = 600;


        let width =
          img.width;

        let height =
          img.height;


        if (width > maxWidth) {

          height =
            height *
            (maxWidth / width);

          width =
            maxWidth;
        }


        canvas.width =
          width;

        canvas.height =
          height;


        const ctx =
          canvas.getContext("2d");


        ctx.drawImage(
          img,
          0,
          0,
          width,
          height
        );


        const compressedImage =
          canvas.toDataURL(
            "image/jpeg",
            0.65
          );


        publishItem(
          compressedImage
        );
      };


      img.src =
        event.target.result;
    };


    reader.onerror = () => {

      alert(
        "The image could not be read. Please try another image."
      );

    };


    reader.readAsDataURL(
      imageFile
    );


  } else {

    publishItem();

  }

});


$$(".choice-card input").forEach(input => {

  input.addEventListener("change", () => {

    $$(".choice-card").forEach(card => {

      card.classList.remove(
        "selected"
      );

    });


    input
      .closest(".choice-card")
      .classList
      .add("selected");

  });

});


[
  "searchInput",
  "statusFilter",
  "locationFilter",
  "sortFilter"
].forEach(id => {

  $(`#${id}`)
    .addEventListener(
      "input",
      renderListings
    );


  $(`#${id}`)
    .addEventListener(
      "change",
      renderListings
    );

});


$("#itemForm input[type=date]").value =
  new Date()
    .toISOString()
    .slice(0, 10);


updateLocations();

renderListings();