(() => {
  const verdicts = {
    gentle:
      "“They genuinely enjoy talking to you and ask questions to keep things flowing. A little pacing balance will bring you even closer.”",
    balanced:
      "“They’re into you — but you double-text 3× more than they do. Play it a little cooler and let them chase.”",
    brutal:
      "“The spark is there, yet you’re killing the tension by over-texting. Stop sending four follow-ups before they reply.”",
    hardcore:
      "“You’re one double-text away from being taken for granted. Put the phone down and let them prove their interest.”"
  };

  const toneCard = document.getElementById("tone-card");
  const toneVerdict = document.getElementById("tone-verdict");

  document.querySelectorAll(".tone-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tone = btn.dataset.tone;
      if (!toneCard || !toneVerdict || !verdicts[tone]) return;
      toneCard.setAttribute("data-tone", tone);
      toneVerdict.textContent = verdicts[tone];
      document.querySelectorAll(".tone-tab").forEach((t) => {
        t.setAttribute("aria-selected", t === btn ? "true" : "false");
      });
    });
  });

  const dialog = document.getElementById("screen-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const closeBtn = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!dialog || !lightboxImg) return;
      const caption = el.dataset.caption || "Whatswho";
      lightboxImg.src = el.dataset.lightbox;
      lightboxImg.alt = caption;
      if (lightboxTitle) lightboxTitle.textContent = caption;
      dialog.showModal();
    });
  });

  closeBtn?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
})();
