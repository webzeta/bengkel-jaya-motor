(function () {
  "use strict";

  var WA_BASE = "https://wa.me/6281213919517";

  /* Dua jalur sama gampang:
     1. Tombol WA umum membuka chat dengan template Mobil/Keluhan/Rencana.
     2. Klik keluhan, lalu tombol hijau langsung membuka WA dengan
        keluhan itu sudah tertulis. Form di bawah hanya jalur ketiga
        buat yang mau cerita lebih lengkap. */
  var SYMPTOMS = {
    "starter-cetek": {
      title: "Starter cuma bunyi cetek",
      area: "Biasanya dicek dari tegangan aki saat distarter, kondisi terminal aki, relay atau solenoid starter, lalu arang di motor starter.",
      service: "Perbaikan sistem starter",
      note: "Hindari memaksa kunci kontak berkali-kali agar aki tidak cepat drop. Ceritakan apakah lampu dashboard ikut mati saat bunyi cetek.",
      wa: "Halo Bengkel Jaya Motor, mobil saya keluhannya starter cuma bunyi cetek. Bisa dibantu cek?"
    },
    "aki-tekor": {
      title: "Aki sering tekor",
      area: "Biasanya dicek dari kesehatan aki dan kekencangan terminal, output pengisian dinamo ampere, lalu kemungkinan arus bocor saat mobil mati.",
      service: "Cek kelistrikan dan aki",
      note: "Catat kapan terakhir kali aki diganti dan apakah tekor terjadi setelah mobil diparkir semalaman atau saat dipakai jalan.",
      wa: "Halo Bengkel Jaya Motor, mobil saya keluhannya aki sering tekor. Bisa dibantu cek?"
    },
    "lampu-redup": {
      title: "Lampu redup saat mesin hidup",
      area: "Biasanya dicek dari tegangan pengisian dinamo ampere, sambungan massa bodi, serta jalur soket lampu.",
      service: "Dinamo ampere / alternator",
      note: "Perhatikan apakah lampu makin redup saat AC atau audio dinyalakan, atau apakah indikator aki di panel ikut menyala.",
      wa: "Halo Bengkel Jaya Motor, mobil saya keluhannya lampu redup saat mesin hidup. Bisa dibantu cek?"
    },
    "power-window": {
      title: "Power window macet",
      area: "Biasanya dicek dari sekring power window, saklar di pintu, kabel yang tertekuk di engsel pintu, lalu motor power window.",
      service: "Kelistrikan power window",
      note: "Sebutkan pintu mana yang macet dan apakah kacanya tidak bergerak sama sekali atau hanya lambat dan tersendat.",
      wa: "Halo Bengkel Jaya Motor, mobil saya keluhannya power window macet. Bisa dibantu cek?"
    },
    "sekring-putus": {
      title: "Sekring putus terus",
      area: "Biasanya dicek dari jalur kabel yang terkelupas atau menempel ke rangka, soket yang longgar atau panas, serta komponen yang memakai jalur sekring tersebut.",
      service: "Cek kelistrikan dan aki",
      note: "Jangan mengganti sekring dengan ukuran ampere lebih besar karena berisiko merusak kabel. Foto posisi sekring yang sering putus bila ada.",
      wa: "Halo Bengkel Jaya Motor, mobil saya keluhannya sekring putus terus. Bisa dibantu cek?"
    },
    "lainnya": {
      title: "Lainnya, saya tidak tahu",
      area: "Tidak apa-apa. Ceritakan saja yang terasa aneh di mobil, misalnya bunyi, bau, atau lampu yang menyala di panel. Bengkel yang akan mengecek sumbernya.",
      service: "Cek kelistrikan dan aki",
      note: "Kalau ada lampu peringatan menyala di panel, foto saja lalu kirim lewat WA setelah pesan ini.",
      wa: "Halo Bengkel Jaya Motor, saya mau tanya kelistrikan mobil.\nMobil:\nKeluhan:\nRencana datang:"
    }
  };

  function buildWaUrl(message) {
    return WA_BASE + "?text=" + encodeURIComponent(message);
  }

  /* 1. Pilih keluhan, tombol hijau langsung buka WA */
  var symptomButtons = Array.prototype.slice.call(document.querySelectorAll(".symptom-btn"));
  var resTitle = document.getElementById("res-title");
  var resArea = document.getElementById("res-area");
  var resService = document.getElementById("res-service");
  var resNote = document.getElementById("res-note");
  var resWaLink = document.getElementById("res-wa-link");

  function selectSymptom(key, focusButton) {
    var data = SYMPTOMS[key];
    if (!data) {
      return;
    }
    symptomButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute("data-symptom") === key;
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      if (isSelected && focusButton) {
        btn.focus();
      }
    });
    if (resTitle) { resTitle.textContent = data.title; }
    if (resArea) { resArea.textContent = data.area; }
    if (resService) { resService.textContent = data.service; }
    if (resNote) { resNote.textContent = data.note; }
    if (resWaLink) { resWaLink.setAttribute("href", buildWaUrl(data.wa)); }
  }

  symptomButtons.forEach(function (btn, index) {
    btn.addEventListener("click", function () {
      selectSymptom(btn.getAttribute("data-symptom"), false);
    });
    btn.addEventListener("keydown", function (event) {
      var nextIndex = -1;
      if (event.key === "ArrowDown") {
        nextIndex = (index + 1) % symptomButtons.length;
      } else if (event.key === "ArrowUp") {
        nextIndex = (index - 1 + symptomButtons.length) % symptomButtons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = symptomButtons.length - 1;
      }
      if (nextIndex !== -1) {
        event.preventDefault();
        selectSymptom(symptomButtons[nextIndex].getAttribute("data-symptom"), true);
      }
    });
  });

  selectSymptom("starter-cetek", false);

  /* 2. Form ringkas 3 kolom, submit menyusun pesan WA */
  var form = document.getElementById("spk-form");
  var fieldMobil = document.getElementById("f-mobil");
  var fieldKeluhan = document.getElementById("f-keluhan");
  var fieldRencana = document.getElementById("f-rencana");
  var errKeluhan = document.getElementById("err-keluhan");
  var feedbackBox = document.getElementById("spk-feedback");
  var feedbackText = document.getElementById("feedback-text");
  var feedbackLink = document.getElementById("feedback-link");

  if (fieldKeluhan) {
    fieldKeluhan.addEventListener("input", function () {
      if (fieldKeluhan.value.trim().length > 0 && errKeluhan) {
        errKeluhan.hidden = true;
        fieldKeluhan.removeAttribute("aria-invalid");
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var mobil = fieldMobil ? fieldMobil.value.trim() : "";
      var keluhan = fieldKeluhan ? fieldKeluhan.value.trim() : "";
      var rencana = fieldRencana ? fieldRencana.value.trim() : "";

      if (!keluhan) {
        if (errKeluhan) {
          errKeluhan.textContent = "Tulis keluhannya dulu ya, singkat saja tidak apa-apa.";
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
      lines.push("Mobil: " + (mobil || "-"));
      lines.push("Keluhan: " + keluhan);
      lines.push("Rencana datang: " + (rencana || "-"));
      var message = lines.join("\n");
      var waUrl = buildWaUrl(message);

      if (feedbackText) { feedbackText.textContent = message; }
      if (feedbackLink) { feedbackLink.setAttribute("href", waUrl); }
      if (feedbackBox) { feedbackBox.hidden = false; }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
