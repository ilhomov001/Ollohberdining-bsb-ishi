/* =========================================================
   1-TOPSHIRIQ: Ma'lumotlar — obyekt va massiv
   ========================================================= */
const books = [
  { id: 1, title: "O'tkan kunlar", author: "Abdulla Qodiriy", category: "Roman", price: 45000, count: 12, available: true, icon: "📕" },
  { id: 2, title: "Mehrobdan chayon", author: "Abdulla Qodiriy", category: "Roman", price: 40000, count: 0, available: false, icon: "📕" },
  { id: 3, title: "JavaScript asoslari", author: "David Flanagan", category: "Dasturlash", price: 120000, count: 7, available: true, icon: "💻" },
  { id: 4, title: "Kosmos sirlari", author: "Karl Sagan", category: "Ilmiy", price: 85000, count: 5, available: true, icon: "🚀" },
  { id: 5, title: "Alisa mo'jizalar mamlakatida", author: "Lyuis Kerroll", category: "Bolalar", price: 35000, count: 20, available: true, icon: "🧸" },
  { id: 6, title: "HTML va CSS", author: "Jon Duckett", category: "Dasturlash", price: 110000, count: 9, available: true, icon: "🎨" },
  { id: 7, title: "Sariq devni minib", author: "Xudoyberdi To'xtaboyev", category: "Bolalar", price: 32000, count: 15, available: true, icon: "🐴" },
  { id: 8, title: "Vaqtning qisqacha tarixi", author: "Stiven Xoking", category: "Ilmiy", price: 95000, count: 6, available: true, icon: "🌌" },
  { id: 9, title: "Python dasturlash", author: "Eric Matthes", category: "Dasturlash", price: 130000, count: 8, available: true, icon: "🐍" },
  { id: 10, title: "Ikki eshik orasi", author: "O'tkir Hoshimov", category: "Roman", price: 50000, count: 10, available: true, icon: "📗" },
  { id: 11, title: "Sapiens", author: "Yuval Harari", category: "Ilmiy", price: 98000, count: 0, available: false, icon: "🧬" }
];

// Turkumlar (bo'limlar) tartibi va belgisi
const categories = [
  { name: "Roman", icon: "📚" },
  { name: "Ilmiy", icon: "🔬" },
  { name: "Dasturlash", icon: "💻" },
  { name: "Bolalar", icon: "🧸" }
];

// Sevimlilar ro'yxati (kitob id lari saqlanadi)
let favorites = [];

const booksList = document.querySelector("#booksList");
const resultInfo = document.querySelector("#resultInfo");

function renderBooks(list) {
  booksList.innerHTML = "";
  resultInfo.textContent = `Topilgan kitoblar: ${list.length} ta`;

  if (list.length === 0) {
    booksList.innerHTML = '<div class="empty">Hech narsa topilmadi 😕</div>';
    return;
  }

  // Har bir turkum uchun alohida bo'lim (sarlavha + kartalar)
  categories.forEach((cat) => {
    const group = list.filter((book) => book.category === cat.name);
    if (group.length === 0) return;

    const section = document.createElement("div");
    section.className = "group";
    section.innerHTML = `
      <h3 class="group-title">${cat.icon} ${cat.name} <span class="count">${group.length} ta</span></h3>
      <div class="group-grid"></div>
    `;
    const grid = section.querySelector(".group-grid");

    group.forEach((book) => {
      const isFav = favorites.includes(book.id);
      const card = document.createElement("article");
      card.className = "book";
      card.innerHTML = `
        <div class="cover ${book.category}">${book.icon}</div>
        <div class="book-body">
          <h3>${book.title}</h3>
          <div class="muted">${book.author}</div>
          <span class="tag">${book.category}</span>
          <div class="price">${formatPrice(book.price)}</div>
          <div class="muted">Soni: ${book.count} ta</div>
          <div class="${book.available ? "status-yes" : "status-no"}">
            ${book.available ? "✔ Mavjud" : "✖ Tugagan"}
          </div>
          <button class="fav-btn ${isFav ? "fav-active" : ""}" data-id="${book.id}">
            ${isFav ? "★ Sevimlilarda" : "☆ Sevimlilarga qo'shish"}
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    booksList.appendChild(section);
  });
}

/* =========================================================
   3-TOPSHIRIQ: Funksiyalar va hisob-kitob (reduce / filter / callback)
   ========================================================= */

// Callback sifatida uzatiladigan formatlovchi funksiyalar
function formatPrice(value) {
  return Math.round(value).toLocaleString("ru-RU") + " so'm";
}

function formatCount(value) {
  return value + " ta";
}

// Jami sonni hisoblash (reduce) — formatter callback sifatida uzatiladi
function calcTotalCount(list, formatter) {
  const total = list.reduce((sum, book) => sum + book.count, 0);
  return formatter(total);
}

// Jami qiymat (filter + reduce): faqat mavjud kitoblar
function calcTotalPrice(list) {
  return list
    .filter((book) => book.available)
    .reduce((sum, book) => sum + book.price * book.count, 0);
}

// Shartli chegirma: 1 000 000 dan oshsa 10%, 500 000 dan oshsa 5%
function calcDiscount(total) {
  if (total > 1000000) return { percent: 10, amount: total * 0.10 };
  if (total > 500000) return { percent: 5, amount: total * 0.05 };
  return { percent: 0, amount: 0 };
}

function renderStats() {
  const totalPrice = calcTotalPrice(books);
  const discount = calcDiscount(totalPrice);

  document.querySelector("#typeCount").textContent = books.length + " xil";
  document.querySelector("#totalCount").textContent = calcTotalCount(books, formatCount); // callback
  document.querySelector("#totalPrice").textContent = formatPrice(totalPrice);            // callback
  document.querySelector("#favCount").textContent = favorites.length + " ta";

  const bonusBox = document.querySelector("#bonusBox");
  if (discount.percent > 0) {
    bonusBox.innerHTML = `
      <div class="bonus">
        🎁 <b>Bonus: ${discount.percent}% chegirma!</b><br>
        Chegirma summasi: <b>${formatPrice(discount.amount)}</b><br>
        To'lanadigan summa: <b>${formatPrice(totalPrice - discount.amount)}</b>
      </div>`;
  } else {
    bonusBox.innerHTML = "";
  }
}

/* =========================================================
   2-TOPSHIRIQ: DOM va hodisalar
   ========================================================= */
const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const filtered = books.filter((book) => {
    const matchText =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    const matchCategory = category === "all" || book.category === category;
    return matchText && matchCategory;
  });

  renderBooks(filtered);
}

searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);

// Sevimlilarga qo'shish / olib tashlash (event delegation)
booksList.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const book = books.find((b) => b.id === id);

  if (favorites.includes(id)) {
    favorites = favorites.filter((favId) => favId !== id);
    showToast(`"${book.title}" sevimlilardan olib tashlandi`);
  } else {
    favorites.push(id);
    showToast(`"${book.title}" sevimlilarga qo'shildi ★`);
  }

  applyFilters();
  renderStats();
});

/* =========================================================
   4-TOPSHIRIQ: Forma, tekshiruv va vaqt bilan ishlash
   ========================================================= */
const clockEl = document.querySelector("#clock");

function formatDateTime(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

function updateClock() {
  clockEl.textContent = "🕒 " + formatDateTime(new Date());
}
updateClock();
setInterval(updateClock, 1000); // har soniyada yangilanadi

const form = document.querySelector("#feedbackForm");
const formError = document.querySelector("#formError");
const resultBox = document.querySelector("#result");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameEl = document.querySelector("#userName");
  const sourceEl = document.querySelector("#source");
  const commentEl = document.querySelector("#comment");
  const roleGroup = document.querySelector("#roleGroup");
  const roleInput = document.querySelector('input[name="role"]:checked');

  const name = nameEl.value.trim();
  const source = sourceEl.value;
  const comment = commentEl.value.trim();

  // Xato belgilarini tozalash va qayta tekshirish
  [nameEl, sourceEl, commentEl, roleGroup].forEach((el) => el.classList.remove("invalid"));
  if (!name) nameEl.classList.add("invalid");
  if (!roleInput) roleGroup.classList.add("invalid");
  if (!source) sourceEl.classList.add("invalid");
  if (!comment) commentEl.classList.add("invalid");

  if (!name || !roleInput || !source || !comment) {
    formError.textContent = "❌ Iltimos, barcha maydonlarni to'ldiring!";
    resultBox.hidden = true;
    return;
  }

  formError.textContent = "";
  const now = new Date();

  resultBox.hidden = false;
  resultBox.innerHTML = `
    <b>✅ Anketa qabul qilindi, rahmat!</b><br>
    🕒 Sana va vaqt: ${formatDateTime(now)}<br>
    👤 Ism: ${name}<br>
    🎓 Rol: ${roleInput.value}<br>
    🔎 Qayerdan bilgan: ${source}<br>
    💬 Fikr: ${comment}
  `;
  form.reset();
  showToast("Anketa yuborildi ✅");
});

/* ---------- Boshlang'ich ishga tushirish ---------- */
renderBooks(books);
renderStats();
