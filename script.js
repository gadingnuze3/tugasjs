// ===========================
//   OSIS SMK — JAVASCRIPT
// ===========================

(function () {
  "use strict";

  // ── DOM Elements ──────────────────────────────────
  const form      = document.getElementById("osisForm");
  const btnSubmit = document.getElementById("btnSubmit");
  const dot1      = document.getElementById("dot1");
  const dot2      = document.getElementById("dot2");
  const dot3      = document.getElementById("dot3");

  // ── Helper: get trimmed value ─────────────────────
  function getValue(id) {
    return document.getElementById(id).value.trim();
  }

  // ── Helper: show error ────────────────────────────
  function showError(fieldId, errId, message) {
    const field = document.getElementById(fieldId);
    const err   = document.getElementById(errId);
    const group = field.closest(".field-group");
    err.textContent = message;
    group.classList.add("field-error");
  }

  // ── Helper: clear error ───────────────────────────
  function clearError(fieldId, errId) {
    const field = document.getElementById(fieldId);
    const err   = document.getElementById(errId);
    const group = field ? field.closest(".field-group") : null;
    if (err) err.textContent = "";
    if (group) group.classList.remove("field-error");
  }

  // ── Validate phone number ─────────────────────────
  function isValidPhone(phone) {
    return /^(\+62|62|0)[0-9]{8,12}$/.test(phone.replace(/\s|-/g, ""));
  }

  // ── Step Indicator Update ─────────────────────────
  function updateStepDots() {
    const nama    = getValue("nama");
    const kelas   = getValue("kelas");
    const jurusan = getValue("jurusan");
    const kontak  = getValue("kontak");
    const gender  = document.querySelector('input[name="jenis_kelamin"]:checked');

    if (nama && kelas) {
      dot1.classList.add("done");
      dot2.classList.add("active");
    } else {
      dot1.classList.remove("done");
      dot2.classList.remove("active", "done");
      dot3.classList.remove("active", "done");
      return;
    }

    if (jurusan && kontak) {
      dot2.classList.add("done");
      dot3.classList.add("active");
    } else {
      dot2.classList.remove("done");
      dot3.classList.remove("active", "done");
      return;
    }

    if (gender) {
      dot3.classList.add("done");
    } else {
      dot3.classList.remove("done");
    }
  }

  // ── Validate all fields ───────────────────────────
  function validate() {
    let valid = true;

    const nama = getValue("nama");
    if (!nama) {
      showError("nama", "err-nama", "⚠ Nama lengkap tidak boleh kosong.");
      valid = false;
    } else if (nama.length < 3) {
      showError("nama", "err-nama", "⚠ Nama minimal 3 karakter.");
      valid = false;
    } else {
      clearError("nama", "err-nama");
    }

    const kelas = getValue("kelas");
    if (!kelas) {
      showError("kelas", "err-kelas", "⚠ Silakan pilih kelas.");
      valid = false;
    } else {
      clearError("kelas", "err-kelas");
    }

    const jurusan = getValue("jurusan");
    if (!jurusan) {
      showError("jurusan", "err-jurusan", "⚠ Silakan pilih jurusan.");
      valid = false;
    } else {
      clearError("jurusan", "err-jurusan");
    }

    const kontak = getValue("kontak");
    if (!kontak) {
      showError("kontak", "err-kontak", "⚠ Nomor kontak tidak boleh kosong.");
      valid = false;
    } else if (!isValidPhone(kontak)) {
      showError("kontak", "err-kontak", "⚠ Format nomor tidak valid. Contoh: 08123456789");
      valid = false;
    } else {
      clearError("kontak", "err-kontak");
    }

    const gender    = document.querySelector('input[name="jenis_kelamin"]:checked');
    const errGender = document.getElementById("err-gender");
    if (!gender) {
      errGender.textContent = "⚠ Silakan pilih jenis kelamin.";
      valid = false;
    } else {
      errGender.textContent = "";
    }

    return valid;
  }

  // ── Live input listeners ───────────────────────────
  document.getElementById("nama").addEventListener("input", function () {
    if (this.value.trim().length >= 3) clearError("nama", "err-nama");
    updateStepDots();
  });

  document.getElementById("kelas").addEventListener("change", function () {
    if (this.value) clearError("kelas", "err-kelas");
    updateStepDots();
  });

  document.getElementById("jurusan").addEventListener("change", function () {
    if (this.value) clearError("jurusan", "err-jurusan");
    updateStepDots();
  });

  document.getElementById("kontak").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9+\-\s]/g, "");
    if (isValidPhone(this.value.trim())) clearError("kontak", "err-kontak");
    updateStepDots();
  });

  document.querySelectorAll('input[name="jenis_kelamin"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      document.getElementById("err-gender").textContent = "";
      updateStepDots();
    });
  });

  // ── Form Submit ────────────────────────────────────
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validate()) {
      const formInner = document.querySelector(".form-inner");
      formInner.style.animation = "none";
      formInner.offsetHeight;
      formInner.style.animation = "shake 0.4s ease";
      return;
    }

    // Loading state
    btnSubmit.disabled = true;
    btnSubmit.querySelector(".btn-text").textContent = "MEMPROSES";
    btnSubmit.querySelector(".btn-icon").textContent = "⏳";

    setTimeout(function () {
      // Ambil semua data form
      const jurusanEl  = document.getElementById("jurusan");
      const jurusanTxt = jurusanEl.options[jurusanEl.selectedIndex].text;
      const now        = new Date();
      const waktu      = now.toLocaleDateString("id-ID", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      }) + ", " + now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

      // Simpan ke sessionStorage
      const payload = {
        nama:    getValue("nama"),
        kelas:   getValue("kelas"),
        jurusan: jurusanTxt,
        kontak:  getValue("kontak"),
        gender:  document.querySelector('input[name="jenis_kelamin"]:checked').value,
        waktu:   waktu
      };

      sessionStorage.setItem("osisPendaftar", JSON.stringify(payload));

      // Pindah ke halaman berhasil
      window.location.href = "berhasil.html";

    }, 1800);
  });

  // ── Inject shake animation ─────────────────────────
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-8px); }
      40%       { transform: translateX(8px); }
      60%       { transform: translateX(-5px); }
      80%       { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(style);

})();