// メニュー、研究業績の絞り込み、写真表示などの操作をまとめています。
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const filterButtons = document.querySelectorAll(".filter-button");
  const publicationCards = document.querySelectorAll(".publication-card");
  const selectedBooks = document.querySelector(".selected-books");
  const topButton = document.querySelector(".floating-top");
  const galleryDialog = document.querySelector(".gallery-dialog");
  const dialogImage = galleryDialog?.querySelector("img");
  const dialogCaption = galleryDialog?.querySelector("p");
  const dialogClose = galleryDialog?.querySelector(".dialog-close");

  // スマートフォンのメニューは、開閉状態を読み上げ支援にも伝えます。
  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
    siteNav?.classList.toggle("open", !isOpen);
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "メニューを開く");
      siteNav.classList.remove("open");
    });
  });

  // data-categoryとボタンのdata-filterを照合して業績を表示します。
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;
      filterButtons.forEach((filterButton) => {
        const selected = filterButton === button;
        filterButton.classList.toggle("active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });
      publicationCards.forEach((card) => {
        card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
      });
      if (selectedBooks) selectedBooks.hidden = selectedCategory !== "all" && selectedCategory !== "book";
    });
  });

  // 表紙やギャラリー写真を選択すると、ダイアログで大きく表示します。
  document.querySelectorAll(".gallery-item, .book-cover").forEach((item) => {
    item.addEventListener("click", () => {
      if (!galleryDialog || !dialogImage || !dialogCaption || typeof galleryDialog.showModal !== "function") return;
      dialogImage.src = item.dataset.full || "";
      dialogImage.alt = item.querySelector("img")?.alt || "";
      dialogCaption.textContent = item.dataset.caption || "";
      galleryDialog.showModal();
    });
  });

  // data-urlにURLが入っている書籍・教材リンクだけを有効にします。
  document.querySelectorAll(".book-link, .resource-link").forEach((link) => {
    const url = link.dataset.url?.trim();
    const status = link.querySelector(".resource-status");
    if (url) {
      link.href = url;
      link.removeAttribute("aria-disabled");
      if (status) status.hidden = true;
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      if (status) status.hidden = false;
    }
  });

  dialogClose?.addEventListener("click", () => galleryDialog?.close());
  galleryDialog?.addEventListener("click", (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });

  // ページを一定量スクロールした後に、上部へ戻るボタンを表示します。
  const updateTopButton = () => topButton?.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
});
