(function () {
  "use strict";

  var WA_BASE = "https://wa.me/6281213919517";

  var SYMPTOMS = {
    "starter-cetek": {
      title: "Starter cuma bunyi cetek",
      area: "Biasanya dicek dari tegangan aki saat distarter, kondisi terminal aki, relay atau solenoid starter, lalu arang (brush) di motor starter.",
      service: "Perbaikan sistem starter",
      note: "Hindari memaksa kunci kontak berkali-kali agar aki tidak cepat drop. Ceritakan apakah lampu dashboard ikut mati saat bunyi cetek.",
      prefill: "Starter cuma bunyi cetek saat mesin coba dinyalakan."
    },
    "aki-tekor": {
      title: "Aki sering tekor",
      area: "Biasanya dicek dari kesehatan aki dan kekencangan terminal, output pengisian alternator (dinamo ampere), lalu kemungkinan arus bocor saat mobil mati.",
      service: "Cek kelistrikan dan aki",
      note: "Catat kapan terakhir kali aki diganti dan apakah tekor terjadi setelah mobil diparkir semalaman atau saat dipakai jalan.",
      prefill: "Aki sering tekor meski baru dipakai atau baru diisi."
    },
    "lampu-redup": {
      title: "Lampu redup saat mesin hidup",
      area: "Biasanya dicek dari tegangan pengisian dinamo ampere / alternator, regulator (IC), dioda, sambungan massa bodi, serta jalur soket lampu.",
      service: "Dinamo ampere / alternator",
      note: "Perhatikan apakah lampu makin redup saat AC atau audio dinyalakan, atau apakah indikator aki di panel ikut menyala.",
      prefill: "Lampu utama terasa redup saat mesin hidup."
    },
    "power-window": {
      title: "Power window macet",
      area: "Biasanya dicek dari sekring power window, saklar di pintu pengemudi atau pintu terkait, kabel yang tertekuk di engsel pintu, lalu motor power window.",
      service: "Kelistrikan power window",
      note: "Sebutkan pintu mana yang macet dan apakah kacanya tidak bergerak sama sekali atau hanya lambat dan tersendat.",
      prefill: "Power window macet dan tidak bisa naik/turun normal."
    },
    "sekring-putus": {
      title: "Sekring putus terus",
      area: "Biasanya dicek dari jalur kabel yang terkelupas atau menempel ke rangka (korsleting), soket yang longgar/panas, serta komponen yang memakai jalur sekring tersebut.",
      service: "Cek kelistrikan dan aki",
      note: "Jangan mengganti sekring dengan ukuran ampere lebih besar karena berisiko merusak kabel. Foto posisi sekring yang sering putus bila ada.",
      prefill: "Sekring sering putus lagi tidak lama setelah diganti."
    },
    "lainnya": {
      title: "Lainnya, saya tidak tahu",
      area: "Tidak apa-apa. Ceritakan saja yang terasa aneh di mobil, misalnya bunyi, bau, atau lampu yang menyala di panel. Bengkel yang akan mengecek sumbernya.",
      service: "Lainnya / belum yakin",
      note: "Kalau ada lampu peringatan menyala di panel, foto saja lalu kirim lewat WA setelah pesan ini.",
      prefill: ""
    }
  };

  function buildWaUrl(message) {
    return WA_BASE + "?text=" + encodeURIComponent(message);
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* 1. Interactive Symptom Checker */
  var symptomButtons = Array.prototype.slice.call(document.querySelectorAll(".symptom-btn"));
  var resTitle = document.getElementById("res-title");
  var resArea = document.getElementById("res-area");
  var resService = document.getElementById("res-service");
  var resNote = document.getElementById("res-note");
  var resFillForm = document.getElementById("res-fill-form");
  var activeSymptomKey = "starter-cetek";
  var lastPrefill = "";

  /* One flow: symptom picker writes straight into the SPK form below. */
  function syncFormWithSymptom(data) {
    var gejalaInput = document.getElementById("f-gejala");
    var layananSelect = document.getElementById("f-layanan");
    var keluhanInput = document.getElementById("f-keluhan");
    var attachedText = document.getElementById("gejala-attached-text");

    if (gejalaInput) {
      gejalaInput.value = data.title;
      gejalaInput.classList.add("field-synced");
    }
    if (attachedText) {
      attachedText.textContent = data.title;
    }
    if (layananSelect) {
      layananSelect.value = data.service;
      layananSelect.classList.add("field-synced");
    }
    if (keluhanInput && (keluhanInput.value.trim() === "" || keluhanInput.value === lastPrefill)) {
      keluhanInput.value = data.prefill;
      lastPrefill = data.prefill;
      clearFieldError(keluhanInput, document.getElementById("err-keluhan"));
    }
  }

  function selectSymptom(key, focusButton) {
    var data = SYMPTOMS[key];
    if (!data) {
      return;
    }

    activeSymptomKey = key;

    symptomButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute("data-symptom") === key;
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      if (isSelected && focusButton) {
        btn.focus();
      }
    });

    if (resTitle) {
      resTitle.textContent = data.title;
    }
    if (resArea) {
      resArea.textContent = data.area;
    }
    if (resService) {
      resService.textContent = data.service;
    }
    if (resNote) {
      resNote.textContent = data.note;
    }
    syncFormWithSymptom(data);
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
        var nextBtn = symptomButtons[nextIndex];
        selectSymptom(nextBtn.getAttribute("data-symptom"), true);
      }
    });
  });

  selectSymptom(activeSymptomKey, false);

  if (resFillForm) {
    resFillForm.addEventListener("click", function (event) {
      event.preventDefault();
      var data = SYMPTOMS[activeSymptomKey];
      var namaInput = document.getElementById("f-nama");
      var pesanSection = document.getElementById("pesan");

      if (data) {
        syncFormWithSymptom(data);
      }
      if (pesanSection) {
        pesanSection.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start"
        });
      }
      if (namaInput) {
        window.setTimeout(function () {
          namaInput.focus({ preventScroll: true });
        }, prefersReducedMotion() ? 0 : 450);
      }
    });
  }

  /* 2. SPK Form + Validation + WhatsApp Composer */
  var form = document.getElementById("spk-form");
  var fieldNama = document.getElementById("f-nama");
  var fieldMobil = document.getElementById("f-mobil");
  var fieldGejala = document.getElementById("f-gejala");
  var fieldLayanan = document.getElementById("f-layanan");
  var fieldKeluhan = document.getElementById("f-keluhan");
  var fieldHari = document.getElementById("f-hari");
  var fieldJam = document.getElementById("f-jam");

  var errNama = document.getElementById("err-nama");
  var errMobil = document.getElementById("err-mobil");
  var errKeluhan = document.getElementById("err-keluhan");
  var sundayNote = document.getElementById("sunday-note");

  var feedbackBox = document.getElementById("spk-feedback");
  var feedbackText = document.getElementById("feedback-text");
  var feedbackLink = document.getElementById("feedback-link");

  function showFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) {
      return;
    }
    inputEl.setAttribute("aria-invalid", "true");
    inputEl.setAttribute("aria-describedby", errorEl.id);
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearFieldError(inputEl, errorEl) {
    if (!inputEl || !errorEl) {
      return;
    }
    inputEl.removeAttribute("aria-invalid");
    inputEl.removeAttribute("aria-describedby");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function updateSundayNote() {
    if (!fieldHari || !sundayNote) {
      return;
    }
    sundayNote.hidden = fieldHari.value.indexOf("Minggu") === -1;
  }

  if (fieldHari) {
    fieldHari.addEventListener("change", updateSundayNote);
    updateSundayNote();
  }

  if (fieldNama) {
    fieldNama.addEventListener("input", function () {
      if (fieldNama.value.trim().length > 0) {
        clearFieldError(fieldNama, errNama);
      }
    });
  }

  if (fieldMobil) {
    fieldMobil.addEventListener("input", function () {
      if (fieldMobil.value.trim().length > 0) {
        clearFieldError(fieldMobil, errMobil);
      }
    });
  }

  if (fieldGejala) {
    fieldGejala.addEventListener("input", function () {
      var attachedText = document.getElementById("gejala-attached-text");
      if (attachedText) {
        attachedText.textContent = fieldGejala.value.trim() || "belum diisi";
      }
    });
  }

  if (fieldLayanan) {
    fieldLayanan.addEventListener("change", function () {
      fieldLayanan.classList.remove("field-synced");
    });
  }

  if (fieldKeluhan) {
    fieldKeluhan.addEventListener("input", function () {
      if (fieldKeluhan.value.trim().length > 0) {
        clearFieldError(fieldKeluhan, errKeluhan);
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nama = fieldNama ? fieldNama.value.trim() : "";
      var mobil = fieldMobil ? fieldMobil.value.trim() : "";
      var gejala = fieldGejala ? fieldGejala.value.trim() : "";
      var layanan = fieldLayanan ? fieldLayanan.value : "";
      var keluhan = fieldKeluhan ? fieldKeluhan.value.trim() : "";
      var hari = fieldHari ? fieldHari.value : "";
      var jam = fieldJam ? fieldJam.value : "";

      var firstInvalid = null;

      /* Sat set: only the name is required. Everything else can be
         continued in the WhatsApp chat itself. */
      if (!nama) {
        showFieldError(fieldNama, errNama, "Isi nama dulu ya, supaya bengkel tahu siapa yang chat.");
        firstInvalid = firstInvalid || fieldNama;
      } else {
        clearFieldError(fieldNama, errNama);
      }
      clearFieldError(fieldMobil, errMobil);
      clearFieldError(fieldKeluhan, errKeluhan);

      if (firstInvalid) {
        if (feedbackBox) {
          feedbackBox.hidden = true;
        }
        firstInvalid.focus();
        return;
      }

      var lines = ["Halo Bengkel Jaya Motor, saya " + nama + "."];
      if (mobil) {
        lines.push("Mobil: " + mobil);
      }
      lines.push("Gejala: " + (gejala || "belum dipilih"));
      if (layanan && layanan.indexOf("belum yakin") === -1) {
        lines.push("Layanan terkait: " + layanan);
      }
      if (keluhan) {
        lines.push("Keluhan: " + keluhan);
      }
      lines.push("Rencana datang: " + hari + " " + jam);
      lines.push("Mohon info estimasi dan ketersediaan. Terima kasih.");
      var message = lines.join("\n");

      var waUrl = buildWaUrl(message);

      if (feedbackText) {
        feedbackText.textContent = message;
      }
      if (feedbackLink) {
        feedbackLink.setAttribute("href", waUrl);
      }
      if (feedbackBox) {
        feedbackBox.hidden = false;
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
