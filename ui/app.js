const $ = (q) => document.querySelector(q),
  v = document.body.className,
  C = v === "c",
  B = v === "b";
const live = "https://widgets0.github.io/widgets0/gallery/";
const icon = (path, size = 18) =>
  '<svg aria-hidden="true" width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  path +
  '"/></svg>';
const arrow = icon("M5 19 19 5M6 5h13v13"),
  mark = icon("M6 3H18V21L12 17L6 21Z"),
  cross = icon("M5 5L19 19M19 5L5 19");
const brand =
  '<a class="brand" href="#catalog" aria-label="Olly — каталог"><svg width="26" height="27" viewBox="0 0 30 30" fill="currentColor" aria-hidden="true">' +
  [
    [5, 5],
    [15, 5],
    [25, 5],
    [5, 15],
    [15, 15],
    [25, 15],
    [10, 25],
    [20, 25],
  ]
    .map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4.4"/>')
    .join("") +
  "</svg>Olly</a>";
let fav = [],
  only = false,
  t = 0,
  g = 0,
  s = 0,
  selected = 2,
  from,
  scroll = 0;
try {
  fav = JSON.parse(localStorage.olly || "[]");
} catch {}
const nav =
  '<a href="#catalog">Каталог</a><button data-info>Как подключить</button><button data-fav>' +
  mark +
  " Избранное</button>";
$("header").innerHTML =
  brand +
  "<nav>" +
  nav +
  '</nav><button class="primary" data-contact>Обсудить виджет ' +
  arrow +
  '</button><button class="menu" aria-label="Меню">' +
  icon("M3 8H21M3 16H21", 24) +
  "</button>";
$("footer").innerHTML =
  brand +
  '<button data-info>Подключение и стоимость</button><a href="mailto:vvvamr@yandex.ru">vvvamr@yandex.ru</a><a href="' +
  live +
  'privacy.html">Конфиденциальность</a><a href="' +
  live +
  'offer.html">Условия</a>';
const search =
  '<label class="search">' +
  icon("M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0", 21) +
  '<input type="search" placeholder="Название, задача или отрасль" aria-label="Поиск виджетов"><kbd>/</kbd></label>';
const select = (key, names) =>
  '<select id="' +
  key +
  '" aria-label="' +
  names[0] +
  '">' +
  names.map((n, i) => '<option value="' + i + '">' + n + "</option>").join("") +
  "</select>";
const tabs = (
  C
    ? [
        "Все задачи",
        "Рассчитать цену",
        "Помочь выбрать",
        "Вовлечь",
        "Собрать заявки",
        "Сообщить об акции",
        "Отзывы и спрос",
      ]
    : types
)
  .map((n, i) => '<button data-tab="' + i + '">' + n + "</button>")
  .join("");
const filters =
  '<div class="filters"><div class="tabs">' +
  tabs +
  '</div><div class="opts">' +
  select(C ? "type" : "goal", C ? ["Все типы", ...types.slice(1)] : goals) +
  select("sector", sectors) +
  "</div></div>";
const title = C
  ? "Что хотите сделать?"
  : B
    ? "Галерея виджетов"
    : "Виджеты для сайта";
const sub =
  "Добавьте на сайт калькулятор, квиз или игру без переделки страниц.";
$("#catalog").innerHTML =
  '<section class="intro"><div><h1>' +
  title +
  "</h1><p>" +
  (C ? "Выберите задачу и попробуйте виджет для своего сайта." : sub) +
  "</p></div>" +
  search +
  "</section>" +
  filters +
  '<div class="summary" aria-live="polite"></div><div class="results"><div class="grid"></div>' +
  (C ? "<aside></aside>" : "") +
  "</div>";
const norm = (str) => str.toLowerCase().replaceAll("ё", "е");
const find = (id) => items.find((x) => x.id == id);
const save = (x) =>
  '<button class="save" aria-label="Избранное — ' +
  x.name +
  '" aria-pressed="' +
  fav.includes(x.id) +
  '" data-save="' +
  x.id +
  '">' +
  mark +
  "</button>";
const pic = (x, i = 0) =>
  '<img width="1200" height="900" ' +
  (i >= 4 ? 'loading="lazy"' : "") +
  ' src="../covers/' +
  x.id +
  '.webp" alt="">';
const link = (x) => "#widget-" + x.path.split("/")[1].split(".")[0];
function card(x, i) {
  const label =
    '<span class="caption"><strong>' +
    x.name +
    "</strong><small>" +
    x.tag +
    "</small></span>";
  return (
    "<article>" +
    (C
      ? '<button class="entry" data-id="' +
        x.id +
        '" aria-pressed="' +
        (x.id === selected) +
        '">' +
        pic(x, i) +
        label +
        "</button>"
      : '<a href="' +
        link(x) +
        '"><div class="cover">' +
        pic(x, i) +
        "</div>" +
        (B
          ? '<span class="number">' + String(i + 1).padStart(2, "0") + "</span>"
          : "") +
        label +
        "</a>") +
    save(x) +
    "</article>"
  );
}
function draw() {
  const q = norm($("input").value.trim());
  const out = items.filter(
    (x) =>
      (!only || fav.includes(x.id)) &&
      (!t || x.type == t) &&
      (!s || x.s.includes(s)) &&
      (!g || x.g.includes(g)) &&
      q
        .split(/\s+/)
        .every((word) =>
          norm(
            [
              x.name,
              x.tag,
              x.keys,
              x.g.includes("4")
                ? "получить контакты оставить заявку заказ"
                : "",
              x.g.includes("5") ? "акция акции скидка" : "",
              x.how,
              x.use,
              types[x.type],
              ...x.industries,
              ...[...x.g].map((n) => goals[n]),
            ].join(" "),
          ).includes(word),
        ),
  );
  document
    .querySelectorAll("[data-tab]")
    .forEach((el) =>
      el.setAttribute("aria-pressed", el.dataset.tab == (C ? g : t)),
    );
  document
    .querySelectorAll("[data-fav]")
    .forEach((el) => el.setAttribute("aria-pressed", only));
  $(".summary").innerHTML =
    only || q || t || s || g
      ? "<span>" +
        (only ? "Избранное" : "Найдено") +
        " · " +
        out.length +
        "</span><button data-reset>Сбросить " +
        cross +
        "</button>"
      : "";
  if (!out.some((x) => x.id === selected)) selected = out[0]?.id;
  $(".grid").innerHTML =
    out.map(card).join("") ||
    "<p>" +
      (only && !fav.length
        ? "Сохраните виджет закладкой рядом с названием."
        : "Ничего не найдено. Попробуйте другую задачу или отрасль.") +
      "</p>";
  if (C) {
    const x = find(selected);
    $("aside").hidden = !x;
    if (x)
      $("aside").innerHTML =
        '<div class="feature"><a aria-label="Демо — ' +
        x.name +
        '" href="' +
        link(x) +
        '">' +
        pic(x) +
        "</a><div><h2>" +
        x.name +
        "</h2><p>" +
        x.how +
        '</p><a class="primary" href="' +
        link(x) +
        '">Попробовать ' +
        arrow +
        '</a><button class="to-list">К списку ↑</button></div></div>';
  }
}
function reset() {
  t = s = g = 0;
  only = false;
  $("input").value = "";
  document.querySelectorAll("select").forEach((el) => (el.value = 0));
  draw();
}
$("input").oninput = draw;
$("#sector").onchange = (e) => {
  s = +e.target.value;
  draw();
};
if (C)
  $("#type").onchange = (e) => {
    t = +e.target.value;
    draw();
  };
else
  $("#goal").onchange = (e) => {
    g = +e.target.value;
    draw();
  };
let active;
function demo(x) {
  const url = x.path + ([0, 6].includes(x.id) ? "?preview=1" : "");
  $(".stage").classList.toggle("calc", x.id === 2);
  $(".stage").innerHTML =
    '<iframe title="Демо — ' + x.name + '" src="../demo/' + url + '"></iframe>';
}
function route() {
  const x = items.find((a) => link(a) === location.hash);
  const back = !!active;
  if (!back && x) {
    scroll = window.scrollY;
    from = document.activeElement;
  }
  active = x;
  $("#catalog").hidden = !!x;
  $("#product").hidden = !x;
  document.title = (x ? x.name : title) + " · Olly";
  $("#product").innerHTML = "";
  if (!x) {
    draw();
    window.scrollTo(0, back ? scroll : 0);
    if (back && from?.hash) {
      const el = $(
        C
          ? ".entry[aria-pressed=true]"
          : '.grid a[href="' + locationHash(from) + '"]',
      );
      el?.focus({ preventScroll: true });
    }
    return;
  }
  const score = (a) =>
    4 * (x.type === a.type) +
    2 * [...a.s].filter((i) => x.s.includes(i)).length +
    [...a.g].filter((i) => x.g.includes(i)).length;
  const related = items
    .filter((a) => a !== x)
    .sort((a, b) => score(b) - score(a));
  $("#product").innerHTML =
    '<a class="back" href="#catalog">← Каталог</a><div class="layout"><section><div class="bar">Интерактивное демо<button data-refresh>Запустить заново ↻</button></div><div class="stage"></div><small>Только тестовые данные. Заявки не отправляются.</small></section><div class="desc"><div class="bar">' +
    types[x.type] +
    save(x) +
    '</div><h1 tabindex="-1">' +
    x.name +
    "</h1><p>" +
    x.how +
    '</p><button class="primary" data-contact>Обсудить подключение ' +
    arrow +
    "</button><h3>Где использовать</h3><p>" +
    x.use +
    "</p><small>" +
    x.industries.join(" · ") +
    '</small><h3>Условия</h3><p>Стоимость согласуем до старта. Установка через HTML-блок или скрипт. Обычно 1–2 рабочих дня после получения материалов и доступа.</p><button data-info>Как подключить →</button></div></div><h2>Другие виджеты</h2><div class="grid">' +
    [...new Set(related)]
      .slice(0, 3)
      .map(
        (a, i) =>
          '<article><a href="' +
          link(a) +
          '">' +
          pic(a, i) +
          "<strong>" +
          a.name +
          "</strong></a></article>",
      )
      .join("") +
    "</div>";
  demo(x);
  window.scrollTo(0, 0);
  $(".desc h1").focus({ preventScroll: true });
}
function locationHash(el) {
  return el.hash || "";
}
const dialog = $("dialog");
function pop(title, body) {
  dialog.innerHTML =
    '<div class="bar"><h2 id="heading">' +
    title +
    '</h2><button aria-label="Закрыть" data-close>' +
    cross +
    "</button></div>" +
    body;
  if (!dialog.open) dialog.showModal();
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("button,a");
  if (!a) return;
  const d = a.dataset;
  if (a.matches(".menu")) pop("Меню", '<div class="links">' + nav + "</div>");
  if (a.matches('[href="#catalog"]')) {
    dialog.close();
    if (!active) {
      reset();
      window.scrollTo(0, 0);
    }
  }
  if ("close" in d) dialog.close();
  if ("tab" in d) {
    if (C) g = +d.tab;
    else t = +d.tab;
    draw();
  }
  if (a.matches(".to-list")) {
    $(".entry[aria-pressed=true]").focus();
    $(".results").scrollIntoView();
  }
  if ("id" in d) {
    selected = +d.id;
    document
      .querySelectorAll(".entry")
      .forEach((el) => el.setAttribute("aria-pressed", el === a));
    const y = $(".grid").scrollTop;
    draw();
    $(".grid").scrollTop = y;
    $(".entry[aria-pressed=true]").focus({ preventScroll: true });
    if (innerWidth < 900) {
      $("aside").scrollIntoView();
      $(".feature .primary").focus({ preventScroll: true });
    }
  }
  if ("save" in d) {
    const id = +d.save;
    fav = fav.includes(id) ? fav.filter((n) => n !== id) : [...fav, id];
    try {
      localStorage.olly = JSON.stringify(fav);
    } catch {}
    a.setAttribute("aria-pressed", fav.includes(id));
    if (only && !active) draw();
  }
  if ("fav" in d) {
    dialog.close();
    const next = !only;
    reset();
    only = next;
    if (active) {
      scroll = 0;
      location.hash = "catalog";
    }
    draw();
    window.scrollTo(0, 0);
  }
  if ("reset" in d) {
    reset();
    $("input").focus();
  }
  if ("refresh" in d) demo(active);
  if ("info" in d)
    pop(
      "Как подключить",
      '<h3>1. Выберите виджет</h3><p>Пришлите ссылку на сайт и расскажите о задаче. Стоимость и объём работ согласуем в переписке.</p><h3>2. Проверьте демо</h3><p>Настроим тексты, цвета и призы. Заявки из форм можно получать в Telegram. CRM, почта и SMS в базовый запуск не входят.</p><h3>3. Добавьте скрипт</h3><p>Подойдёт Tilda, WordPress или другой сайт с HTML-блоком. Запуск обычно занимает 1–2 рабочих дня после получения доступа и материалов.</p><button class="primary" data-contact>Обсудить виджет ' +
        arrow +
        '</button> <a href="' +
        live +
        '#free-test" target="_blank" rel="noopener">Условия пилота ↗</a>',
    );
  if ("contact" in d)
    pop(
      "Обсудить виджет",
      "<p>" +
        (active ? "Ваш выбор — " + active.name + ". " : "") +
        'Укажите адрес сайта и задачу. Стоимость зависит от настройки, условия согласуем до старта.</p><a class="primary" href="mailto:vvvamr@yandex.ru?subject=' +
        encodeURIComponent("Olly — " + (active?.name || "подбор виджета")) +
        '">Написать на почту ' +
        arrow +
        '</a><p>vvvamr@yandex.ru</p><a href="' +
        live +
        '#cta" target="_blank" rel="noopener">Форма на действующем сайте ↗</a>',
    );
});
document.onkeydown = (e) => {
  if (e.key === "/" && !dialog.open && !active && e.target !== $("input")) {
    e.preventDefault();
    $("input").focus();
  }
};
window.onhashchange = () => {
  dialog.close();
  route();
};
window.onmessage = (e) => {
  if (
    e.source === $("iframe")?.contentWindow &&
    e.data?.type === "widgets0:close"
  )
    location.hash = "catalog";
};
history.scrollRestoration = "manual";
route();
