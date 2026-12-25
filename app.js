(function () {
  "use strict";

  var WA_BASE = "https://wa.me/6281213919517";

  function buildWaUrl(message) {
    return WA_BASE + "?text=" + encodeURIComponent(message);
  }

  /* Saran aman sebelum ke bengkel, mengikuti keluhan yang dipilih
     atau diketik. Saran hanya untuk user, tidak ikut terkirim ke WA. */
  var SARAN = [
    {
      keys: ["aki", "tekor", "drop", "soak"],
      items: [
        "Foto kondisi aki dan kabel terminalnya, kirim lewat WA kalau bisa.",
        "Jangan jumper sembarangan kalau tidak yakin caranya.",
        "Catat kapan terakhir kali aki diganti."
      ]
    },
    {
      keys: ["starter", "cetek", "distarter", "di starter"],
      items: [
        "Jangan starter berulang-ulang terlalu lama, aki bisa ikut drop.",
        "Pastikan posisi gigi netral, atau injak kopling/rem sesuai mobilmu.",
        "Perhatikan apakah lampu dashboard ikut mati saat bunyi cetek, ceritakan ke bengkel."
      ]
    },
    {
      keys: ["lampu", "redup"],
      items: [
        "Foto lampu yang mati atau redup supaya bengkel tahu posisinya.",
        "Cek bohlam atau sekring hanya kalau kamu paham caranya.",
        "Catat apakah lampu makin redup saat AC atau audio dinyalakan."
      ]
    },
    {
      keys: ["power window", "jendela", "kaca"],
      items: [
        "Jangan paksa tombolnya berulang-ulang.",
        "Tutup kaca manual kalau bisa, antisipasi hujan selama perjalanan.",
        "Sebutkan pintu mana yang macet saat chat WA."
      ]
    },
    {
      keys: ["klakson"],
      items: [
        "Catat sejak kapan klakson mati.",
        "Perhatikan apakah ada kelistrikan lain yang ikut mati, misalnya lampu atau audio."
      ]
    },
    {
      keys: ["mati saat idle", "idle", "rpm", "mati tiba"],
      items: [
        "Jangan paksa jalan jauh kalau mobil sering mati sendiri.",
        "Catat kondisi saat mati, misalnya saat berhenti di lampu merah atau saat AC menyala.",
        "Kalau ada lampu peringatan menyala di panel, foto lalu kirim lewat WA."
      ]
    }
  ];

  var form = document.getElementById("spk-form");
  var fieldNama = document.getElementById("f-nama");
  var fieldMobil = document.getElementById("f-mobil");
  var fieldKeluhan = document.getElementById("f-keluhan");
  var errKeluhan = document.getElementById("err-keluhan");
  var feedbackBox = document.getElementById("spk-feedback");
  var feedbackText = document.getElementById("feedback-text");
  var feedbackLink = document.getElementById("feedback-link");
  var saranBox = document.getElementById("saran-box");
  var saranList = document.getElementById("saran-list");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));

  function updateSaran() {
    if (!saranBox || !saranList || !fieldKeluhan) { return; }
    var text = fieldKeluhan.value.toLowerCase();
    var found = null;
    for (var i = 0; i < SARAN.length; i++) {
      for (var j = 0; j < SARAN[i].keys.length; j++) {
        if (text.indexOf(SARAN[i].keys[j]) !== -1) { found = SARAN[i]; break; }
      }
      if (found) { break; }
    }
    saranList.innerHTML = "";
    if (!found) {
      saranBox.hidden = true;
      return;
    }
    found.items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      saranList.appendChild(li);
    });
    saranBox.hidden = false;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      if (!fieldKeluhan) { return; }
      fieldKeluhan.value = chip.getAttribute("data-keluhan");
      chips.forEach(function (c) {
        c.classList.toggle("chip-active", c === chip);
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      if (errKeluhan) { errKeluhan.hidden = true; }
      fieldKeluhan.removeAttribute("aria-invalid");
      updateSaran();
      fieldKeluhan.focus();
    });
    chip.setAttribute("aria-pressed", "false");
  });

  if (fieldKeluhan) {
    fieldKeluhan.addEventListener("input", function () {
      if (fieldKeluhan.value.trim().length > 0 && errKeluhan) {
        errKeluhan.hidden = true;
        fieldKeluhan.removeAttribute("aria-invalid");
      }
      updateSaran();
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nama = fieldNama ? fieldNama.value.trim() : "";
      var mobil = fieldMobil ? fieldMobil.value.trim() : "";
      var keluhan = fieldKeluhan ? fieldKeluhan.value.trim() : "";

      if (!keluhan) {
        if (errKeluhan) {
          errKeluhan.textContent = "Tulis keluhannya dulu ya, singkat saja tidak apa-apa. Boleh ketuk saran di atas.";
          errKeluhan.hidden = false;
        }
        if (fieldKeluhan) {
          fieldKeluhan.setAttribute("aria-invalid", "true");
          fieldKeluhan.focus();
        }
        if (feedbackBox) { feedbackBox.hidden = true; }
        return;
      }

      var lines = ["Halo Bengkel Jaya Motor, saya mau tanya kelistrikan mobil."];
      lines.push("Nama: " + (nama || "-"));
      lines.push("Mobil: " + (mobil || "-"));
      lines.push("Keluhan: " + keluhan);
      var message = lines.join("\n");
      var waUrl = buildWaUrl(message);

      if (feedbackText) { feedbackText.textContent = message; }
      if (feedbackLink) { feedbackLink.setAttribute("href", waUrl); }
      if (feedbackBox) { feedbackBox.hidden = false; }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
