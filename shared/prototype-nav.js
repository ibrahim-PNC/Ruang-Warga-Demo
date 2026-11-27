(function () {
  const SCREENS = [
    // Public (6)
    { id: "pub_01_landing_page", label: "PUB-01: Beranda Publik", group: "Public" },
    { id: "pub_02_public_report_listing", label: "PUB-02: Laporan Publik", group: "Public" },
    { id: "pub_03_public_report_detail", label: "PUB-03: Detail Laporan Publik", group: "Public" },
    { id: "pub_04_community_directory", label: "PUB-04: Direktori Warga & RW", group: "Public" },
    { id: "pub_05_organization_detail", label: "PUB-05: Profil Organisasi RW 05", group: "Public" },
    { id: "pub_06_login_portal_ruangwarga", label: "PUB-06: Login Portal", group: "Public" },

    // Resident / Warga (6)
    { id: "res_01_resident_dashboard", label: "RES-01: Dashboard Warga", group: "Warga" },
    { id: "res_02_create_report", label: "RES-02: Buat Laporan Baru", group: "Warga" },
    { id: "res_03_submission_success", label: "RES-03: Laporan Terkirim", group: "Warga" },
    { id: "res_04_my_reports", label: "RES-04: Laporan Saya", group: "Warga" },
    { id: "res_05_resident_report_detail", label: "RES-05: Detail Laporan Warga", group: "Warga" },
    { id: "res_06_report_confirmation", label: "RES-06: Konfirmasi Hasil", group: "Warga" },

    // Satgas / Member (4)
    { id: "mem_01_member_dashboard", label: "MEM-01: Dashboard Satgas", group: "Satgas" },
    { id: "mem_02_daftar_tugas_satgas_lapangan", label: "MEM-02: Daftar Tugas Satgas", group: "Satgas" },
    { id: "mem_03_detail_instruksi_tugas_satgas", label: "MEM-03: Detail Instruksi Tugas", group: "Satgas" },
    { id: "mem_04_update_tugas_satgas_lapangan", label: "MEM-04: Update Progres & Bukti", group: "Satgas" },

    // Admin / Pengurus RW (10)
    { id: "adm_01_administrator_dashboard", label: "ADM-01: Dashboard Pengurus RW", group: "Admin RW" },
    { id: "adm_02_manajemen_laporan_warga", label: "ADM-02: Manajemen Laporan", group: "Admin RW" },
    { id: "adm_03_moderasi_detail_laporan", label: "ADM-03: Moderasi Detail Laporan", group: "Admin RW" },
    { id: "adm_04_buat_tugas_baru_disposisi_lapangan", label: "ADM-04: Buat Tugas / Disposisi", group: "Admin RW" },
    { id: "adm_05_manajemen_tugas_lapangan", label: "ADM-05: Manajemen Tugas Lapangan", group: "Admin RW" },
    { id: "adm_06_task_detail_admin_review_bukti", label: "ADM-06: Review Bukti Tugas", group: "Admin RW" },
    { id: "adm_07_verifikasi_warga_manajemen_anggota", label: "ADM-07: Verifikasi Warga", group: "Admin RW" },
    { id: "adm_08_manajemen_profil_organisasi_rw_05", label: "ADM-08: Manajemen Profil RW 05", group: "Admin RW" },
    { id: "adm_09_dasbor_keuangan_lingkungan_rw_05", label: "ADM-09: Dasbor Keuangan RW 05", group: "Admin RW" },
    { id: "adm_10_manajemen_transaksi_buku_kas_rw_05", label: "ADM-10: Buku Kas & Transaksi", group: "Admin RW" }
  ];

  const currentFile = window.location.pathname.split("/").pop().replace(".html", "") || "pub_01_landing_page";
  const rolePrefix = currentFile.split("_")[0]; // pub, res, mem, adm

  function saveSession(obj) {
    try {
      const json = JSON.stringify(obj);
      sessionStorage.setItem("rw_session", json);
      window.name = "RW_SESSION:" + json;
    } catch {}
  }

  function getSession() {
    try {
      // Clear any legacy localStorage session from earlier builds
      localStorage.removeItem("rw_session");
      const ss = sessionStorage.getItem("rw_session");
      if (ss) return JSON.parse(ss);
      if (window.name && window.name.startsWith("RW_SESSION:")) {
        return JSON.parse(window.name.slice("RW_SESSION:".length));
      }
      return null;
    } catch {
      return null;
    }
  }

  // Auto-persist logged-in session when user is inside res/mem/adm dashboards
  if (rolePrefix === "res") {
    saveSession({ role: "warga", name: "Budi Santoso" });
  } else if (rolePrefix === "adm") {
    saveSession({ role: "admin", name: "Pak H. Sukirman" });
  } else if (rolePrefix === "mem") {
    saveSession({ role: "satgas", name: "Agus Hermanto" });
  }

  function go(screenId) {
    if (!screenId) return;
    window.location.href = screenId + ".html";
  }

  function showToast(msg, type) {
    let container = document.getElementById("rw-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "rw-toast-container";
      container.style.cssText = "position:fixed;bottom:24px;left:24px;z-index:10000;display:flex;flex-direction:column;gap:8px;font-family:Inter,sans-serif;";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    const isSuccess = type === "success";
    toast.style.cssText = `background:${isSuccess ? "#243472" : "#162048"};color:#FFFFFF;border-left:4px solid ${
      isSuccess ? "#57BF94" : "#94A5D5"
    };padding:12px 16px;border-radius:12px;font-size:13px;font-weight:500;box-shadow:0 12px 30px rgba(22,32,72,0.22);max-width:340px;display:flex;align-items:center;gap:10px;transition:opacity 0.25s;`;
    toast.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${isSuccess ? "#57BF94" : "#94A5D5"};flex-shrink:0;"></span><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function openSanggahanModal() {
    if (document.getElementById("rw-sanggahan-modal")) return;
    const overlay = document.createElement("div");
    overlay.id = "rw-sanggahan-modal";
    overlay.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
    overlay.innerHTML = `
      <div style="background:#FFFFFF;border-radius:20px;max-width:520px;width:100%;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.28);overflow:hidden;">
        <div style="background:#243472;color:#FFFFFF;padding:20px 24px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:11px;font-weight:600;color:#57BF94;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">Hak Sanggah Warga</div>
            <h3 style="margin:4px 0 0;font-size:18px;font-weight:700;font-family:Poppins,sans-serif;">Ajukan Sanggahan / Tanggapan</h3>
          </div>
          <button id="rw-sang-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:32px;height:32px;border-radius:8px;cursor:pointer;font-weight:700;font-family:Poppins,sans-serif;">✕</button>
        </div>
        <form id="rw-sang-form" style="padding:24px;display:flex;flex-direction:column;gap:16px;">
          <div>
            <label style="display:block;font-size:13px;font-weight:600;color:#162048;margin-bottom:6px;font-family:Poppins,sans-serif;">Alasan Sanggahan</label>
            <select id="rw-sang-reason" style="width:100%;padding:10px 12px;border:1px solid #D8E0EE;border-radius:10px;font-size:14px;color:#162048;background:#F7F9FC;">
              <option value="Perbaikan belum tuntas / masih bermasalah">Perbaikan belum tuntas / masih bermasalah</option>
              <option value="Hasil pengerjaan tidak sesuai laporan awal">Hasil pengerjaan tidak sesuai laporan awal</option>
              <option value="Foto bukti tidak sesuai kondisi lapangan">Foto bukti tidak sesuai kondisi lapangan</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>
          <div>
            <label style="display:block;font-size:13px;font-weight:600;color:#162048;margin-bottom:6px;font-family:Poppins,sans-serif;">Detail Kondisi Lapangan</label>
            <textarea id="rw-sang-detail" rows="3" required placeholder="Jelaskan kondisi yang masih perlu diperbaiki oleh Satgas RW 05..." style="width:100%;padding:10px 12px;border:1px solid #D8E0EE;border-radius:10px;font-size:14px;color:#162048;background:#F7F9FC;resize:vertical;"></textarea>
          </div>
          <div>
            <label style="display:block;font-size:13px;font-weight:600;color:#162048;margin-bottom:6px;font-family:Poppins,sans-serif;">Lampirkan Foto Bukti Kondisi Lapangan <span style="color:#ba1a1a;">* (Wajib)</span></label>
            <input id="rw-sang-file" type="file" accept="image/*" required style="width:100%;font-size:13px;color:#4A5878;padding:8px;border:1px dashed #94A5D5;border-radius:10px;background:#F7F9FC;" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;padding-top:8px;">
            <button type="button" id="rw-sang-cancel" style="padding:10px 16px;border-radius:10px;border:1px solid #D8E0EE;background:#FFFFFF;color:#4A5878;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Batal</button>
            <button type="submit" style="padding:10px 18px;border-radius:10px;border:none;background:#243472;color:#FFFFFF;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Kirim Sanggahan ke RW</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.querySelector("#rw-sang-close").addEventListener("click", close);
    overlay.querySelector("#rw-sang-cancel").addEventListener("click", close);
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) close();
    });
    overlay.querySelector("#rw-sang-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const reason = overlay.querySelector("#rw-sang-reason").value;
      const detail = overlay.querySelector("#rw-sang-detail").value.trim();
      const fileInput = overlay.querySelector("#rw-sang-file");
      const fileName = fileInput.files && fileInput.files[0] ? fileInput.files[0].name : "";
      if (!detail || !fileName) {
        showToast("Mohon isi detail kondisi lapangan dan lampirkan foto bukti wajib.", "info");
        return;
      }
      close();

      // Update button state on page
      const sangBtn = Array.from(document.querySelectorAll("button, a")).find((b) =>
        (b.innerText || "").toLowerCase().includes("ajukan sanggahan")
      );
      if (sangBtn) {
        sangBtn.innerText = "Sanggahan Terkirim (Menunggu Tinjauan RW) ✓";
        sangBtn.style.backgroundColor = "#EEF1FA";
        sangBtn.style.color = "#243472";
        sangBtn.style.borderColor = "#94A5D5";
        sangBtn.disabled = true;
      }

      // Insert visible sanggahan status banner above the evaluation card if possible
      const banner = document.createElement("div");
      banner.style.cssText = "margin-top:12px;padding:12px 14px;border-radius:12px;background:#EEF1FA;border:1px solid #94A5D5;color:#162048;font-size:13px;font-family:Inter,sans-serif;";
      banner.innerHTML = `<strong style="font-family:Poppins,sans-serif;color:#243472;">Sanggahan Warga Tercatat:</strong> ${reason} — "${detail}" <div style="margin-top:4px;font-size:12px;color:#4A5878;">Bukti foto: <strong>${fileName}</strong></div>`;
      if (sangBtn && sangBtn.parentElement) {
        sangBtn.parentElement.insertBefore(banner, sangBtn.nextSibling);
      }

      showToast("Sanggahan & foto bukti berhasil dikirim ke Pengurus RW 05!", "success");
    });
  }

  function resolvePath(path) {
    if (!path) return null;
    if (path === "beranda") return "pub_01_landing_page";
    if (path === "laporan-publik") return "pub_02_public_report_listing";
    if (path === "direktori-warga" || path === "direktori-lingkungan") return "pub_04_community_directory";
    if (path === "profil-organisasi" || path === "pub-05-preview") return "pub_05_organization_detail";
    if (path === "masuk" || path === "daftar" || path === "daftar-warga" || path === "ganti-peran") return "pub_06_login_portal_ruangwarga";

    if (path === "buat-laporan") return "res_02_create_report";
    if (path === "laporan-saya") return "res_04_my_reports";
    if (path === "konfirmasi-laporan" || path === "konfirmasi-hasil") return "res_06_report_confirmation";

    if (path === "dashboard-satgas") return "mem_01_member_dashboard";
    if (path === "tugas-saya") return "mem_02_daftar_tugas_satgas_lapangan";
    if (path === "update-progres-bukti") return "mem_04_update_tugas_satgas_lapangan";
    if (path === "portal-warga") return "pub_01_landing_page";
    if (path === "kembali-ke-portal-warga") return "res_01_resident_dashboard";

    if (path === "manajemen-laporan") return "adm_02_manajemen_laporan_warga";
    if (path === "buat-tugas") return "adm_04_buat_tugas_baru_disposisi_lapangan";
    if (path === "manajemen-tugas") return "adm_05_manajemen_tugas_lapangan";
    if (path === "detail-tugas" || path.startsWith("tiket-tsk")) return "adm_06_task_detail_admin_review_bukti";
    if (path === "verifikasi-warga") return "adm_07_verifikasi_warga_manajemen_anggota";
    if (path === "profil-rw") return "adm_08_manajemen_profil_organisasi_rw_05";
    if (path === "keuangan-lingkungan") return "adm_09_dasbor_keuangan_lingkungan_rw_05";
    if (path === "seluruh-transaksi-adm-10" || path === "catat-transaksi-baru") return "adm_10_manajemen_transaksi_buku_kas_rw_05";

    if (path === "dashboard") {
      if (rolePrefix === "adm") return "adm_01_administrator_dashboard";
      if (rolePrefix === "mem") return "mem_01_member_dashboard";
      return "res_01_resident_dashboard";
    }

    if (path.startsWith("detail-laporan") || path.startsWith("tiket-rw")) {
      if (rolePrefix === "adm") return "adm_03_moderasi_detail_laporan";
      if (rolePrefix === "res") return "res_05_resident_report_detail";
      return "pub_03_public_report_detail";
    }

    return null;
  }

  // Interactive Tabs Filtering helper (works on ADM-01, MEM-01, MEM-02, etc.)
  function setupTabs() {
    const tabKeywords = [
      "semua antrean", "diajukan baru", "sedang ditinjau", "diterima belum ditugaskan",
      "semua ditugaskan", "to do", "in progress", "pending review",
      "semua tugas", "butuh tindakan", "sedang dikerjakan", "menunggu review", "selesai"
    ];
    const buttons = Array.from(document.querySelectorAll("button"));
    const tabButtons = buttons.filter((b) => {
      const t = (b.innerText || "").replace(/\s+/g, " ").toLowerCase().trim();
      return tabKeywords.some((k) => t.startsWith(k));
    });
    if (tabButtons.length >= 2) {
      const tabGroup = tabButtons[0].parentElement;
      if (tabGroup) {
        tabButtons.forEach((btn) => {
          btn.style.cursor = "pointer";
          btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            tabButtons.forEach((tb) => {
              tb.classList.remove("bg-primary", "text-on-primary", "border-b-2", "border-primary", "text-primary", "font-semibold");
              tb.style.borderBottom = "2px solid transparent";
              tb.style.backgroundColor = "";
              tb.style.color = "#4A5878";
            });
            if (currentFile === "mem_02_daftar_tugas_satgas_lapangan") {
              btn.style.backgroundColor = "#243472";
              btn.style.color = "#FFFFFF";
            } else {
              btn.style.borderBottom = "2px solid #243472";
              btn.style.color = "#243472";
            }
            btn.classList.add("font-semibold");

            const label = (btn.innerText || "").toLowerCase();
            const cards = Array.from(document.querySelectorAll("main div")).filter((d) => {
              const txt = d.innerText || "";
              return (txt.includes("#RW-2026-") || txt.includes("#TSK-")) && d.querySelector("button, a");
            });
            const uniqueCards = cards.filter((c) => !cards.some((other) => other !== c && other.contains(c)));

            uniqueCards.forEach((card) => {
              const cText = card.innerText.toLowerCase();
              if (label.includes("semua")) {
                card.style.display = "";
              } else if (label.includes("diajukan")) {
                card.style.display = cText.includes("diajukan") ? "" : "none";
              } else if (label.includes("ditinjau")) {
                card.style.display = cText.includes("ditinjau") || cText.includes("under review") ? "" : "none";
              } else if (label.includes("diterima")) {
                card.style.display = cText.includes("diterima") || cText.includes("tugaskan") ? "" : "none";
              } else if (label.includes("butuh tindakan") || label.includes("to do")) {
                card.style.display = cText.includes("to do") || cText.includes("butuh tindakan") || cText.includes("sangat tinggi") ? "" : "none";
              } else if (label.includes("sedang dikerjakan") || label.includes("in progress")) {
                card.style.display = cText.includes("progress") || cText.includes("dikerjakan") ? "" : "none";
              } else if (label.includes("menunggu review") || label.includes("pending")) {
                card.style.display = cText.includes("pending") || cText.includes("review") ? "" : "none";
              } else if (label.includes("selesai")) {
                card.style.display = cText.includes("selesai") || cText.includes("done") ? "" : "none";
              }
            });
          });
        });
      }
    }

    // MEM-02 Search & Dropdown filters
    if (currentFile === "mem_02_daftar_tugas_satgas_lapangan") {
      const searchEl = document.querySelector('main input[type="text"], main input[type="search"], main input:not([type])');
      const selects = Array.from(document.querySelectorAll("main select"));
      const applyMem02Filters = () => {
        const q = (searchEl ? searchEl.value : "").toLowerCase().trim();
        const cat = selects[0] ? selects[0].value.toLowerCase() : "";
        const prio = selects[1] ? selects[1].value.toLowerCase() : "";
        const cards = Array.from(document.querySelectorAll("main div")).filter((d) => {
          const txt = d.innerText || "";
          return txt.includes("#TSK-") && d.querySelector("button, a");
        });
        const uniqueCards = cards.filter((c) => !cards.some((other) => other !== c && other.contains(c)));
        uniqueCards.forEach((card) => {
          const cText = card.innerText.toLowerCase();
          const matchQ = !q || cText.includes(q);
          const matchCat = !cat || cat.includes("semua") || cText.includes(cat.split("&")[0].trim());
          const matchPrio = !prio || prio.includes("semua") || cText.includes(prio);
          card.style.display = matchQ && matchCat && matchPrio ? "" : "none";
        });
      };
      if (searchEl) searchEl.addEventListener("input", applyMem02Filters);
      selects.forEach((s) => s.addEventListener("change", applyMem02Filters));
    }
  }

  function clearSession() {
    try {
      localStorage.removeItem("rw_session");
      localStorage.removeItem("rw_redirect_after_login");
      sessionStorage.removeItem("rw_session");
      sessionStorage.removeItem("rw_redirect_after_login");
      window.name = "";
    } catch {}
  }

  // Sync header on PUB-01..PUB-05: show Account Pill + Keluar when logged in, otherwise keep Masuk / Daftar
  if (rolePrefix === "pub" && currentFile !== "pub_06_login_portal_ruangwarga") {
    window.addEventListener("DOMContentLoaded", function () {
      const session = getSession();
      if (!session) return;
      const header = document.querySelector("header");
      if (!header) return;

      const masukBtn = Array.from(header.querySelectorAll("a, button")).find((b) => {
        const t = (b.innerText || "").toLowerCase().trim();
        return t === "masuk" || t === "masuk / login";
      });
      const daftarBtn = Array.from(header.querySelectorAll("a, button")).find((b) => {
        const t = (b.innerText || "").toLowerCase().trim();
        return t === "daftar warga" || t === "daftar";
      });

      const dashMap = {
        warga: "res_01_resident_dashboard",
        admin: "adm_01_administrator_dashboard",
        satgas: "mem_01_member_dashboard"
      };
      const dashTarget = dashMap[session.role] || "res_01_resident_dashboard";

      if (masukBtn && masukBtn.parentElement) {
        const container = masukBtn.parentElement;
        if (daftarBtn) daftarBtn.style.display = "none";
        masukBtn.outerHTML = `
          <a href="${dashTarget}.html" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:10px;background:#E9ECF5;color:#243472;font-size:12px;font-weight:600;text-decoration:none;font-family:Poppins,sans-serif;">
            <span style="width:7px;height:7px;border-radius:50%;background:#57BF94;display:inline-block;"></span>
            <span>${session.name}</span>
          </a>
          <button id="rw-logout-btn" type="button" style="padding:6px 12px;border-radius:10px;border:1px solid #D8E0EE;background:#FFFFFF;color:#4A5878;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Keluar</button>
        `;
        const logoutBtn = container.querySelector("#rw-logout-btn");
        if (logoutBtn) {
          logoutBtn.addEventListener("click", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            clearSession();
            showToast("Anda telah keluar. Mode Pengunjung Publik aktif.", "info");
            setTimeout(() => window.location.reload(), 400);
          });
        }
      }
    });
  }

  // On PUB-02: if user is already logged in, override Stitch's showGuestSupportPrompt so inline onclick never blocks voting
  if (currentFile === "pub_02_public_report_listing") {
    const patchPub02Prompt = function () {
      const origShow = window.showGuestSupportPrompt;
      if (typeof origShow === "function" && !origShow._rwPatched) {
        window.showGuestSupportPrompt = function (title) {
          const session = getSession();
          if (!session) {
            localStorage.setItem("rw_redirect_after_login", "pub_02_public_report_listing");
            return origShow(title);
          }
          // Logged in: do nothing (capture click handler already handles voting)
        };
        window.showGuestSupportPrompt._rwPatched = true;
      }
    };
    patchPub02Prompt();
    window.addEventListener("DOMContentLoaded", patchPub02Prompt);
  }

  // On PUB-03: if already logged in, reflect verified resident state in the guest notice box
  if (currentFile === "pub_03_public_report_detail") {
    window.addEventListener("DOMContentLoaded", function () {
      const session = getSession();
      if (!session) return;
      const loginBtn = Array.from(document.querySelectorAll("button, a")).find((b) =>
        (b.innerText || "").toLowerCase().includes("masuk untuk mendukung")
      );
      if (loginBtn) {
        const box = loginBtn.parentElement;
        loginBtn.style.display = "none";
        if (box) {
          box.innerHTML = `<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#162048;background:#E6F7F0;border:1px solid #57BF94;border-radius:10px;padding:10px 12px;"><span style="width:8px;height:8px;border-radius:50%;background:#57BF94;flex-shrink:0;"></span><span>Masuk sebagai <strong>${session.name}</strong> — Anda dapat langsung memberi dukungan.</span></div>`;
        }
      }
    });
  }

  // ==========================================================
  // SATGAS URGENT MOBILE PUSH NOTIFICATION SYSTEM (MEM-01..04)
  // Active as long as Satgas has not logged out
  // ==========================================================
  function playUrgentAlertSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.18].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(880, ctx.currentTime + offset);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.15);
      });
    } catch {}
  }

  function triggerSatgasPush(tier) {
    const isUrgent = tier === "urgent";
    if (isUrgent) {
      playUrgentAlertSound();
      if (navigator.vibrate) navigator.vibrate([220, 100, 220]);
    }

    const title = isUrgent
      ? "🚨 [URGENT RW 05] Penugasan Darurat Lapangan"
      : "📋 [Penugasan Reguler] Tugas Baru Satgas";
    const body = isUrgent
      ? "#TSK-031 • Tutup Saluran Air Amblas 30cm di Gang Melati RT 03. Risiko kecelakaan warga — butuh penanganan segera!"
      : "#TSK-034 • Pengecekan rutin lampu PJU Blok C2 RT 01 (Target: Besok 16.00 WIB).";

    // Fire real OS/Browser Notification if permitted
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body, tag: isUrgent ? "rw-urgent" : "rw-normal", requireInteraction: isUrgent });
      } catch {}
    }

    // Also render realistic Mobile Push Notification Banner inside prototype
    const old = document.getElementById("rw-satgas-push-banner");
    if (old) old.remove();

    const banner = document.createElement("div");
    banner.id = "rw-satgas-push-banner";
    banner.style.cssText = `position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:10002;width:min(440px,calc(100vw - 32px));background:${
      isUrgent ? "#93000a" : "#243472"
    };color:#FFFFFF;border-radius:18px;padding:14px 16px;box-shadow:0 20px 50px rgba(22,32,72,0.38);border:2px solid ${
      isUrgent ? "#ffdad6" : "#57BF94"
    };font-family:Inter,sans-serif;`;
    banner.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
        <div style="flex:1;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
            <span style="padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;background:${
              isUrgent ? "#ffdad6" : "#57BF94"
            };color:${isUrgent ? "#93000a" : "#162048"};">${isUrgent ? "SKALA URGENT • PUSH HP" : "REGULER • PUSH HP"}</span>
            <span style="font-size:11px;opacity:0.85;">Baru saja • RuangWarga</span>
          </div>
          <div style="font-size:14px;font-weight:700;font-family:Poppins,sans-serif;margin-bottom:3px;">${title}</div>
          <div style="font-size:12px;line-height:1.45;opacity:0.95;">${body}</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:10px;">
            <button id="rw-push-open" style="padding:6px 12px;border-radius:8px;border:none;background:${
              isUrgent ? "#FFFFFF" : "#57BF94"
            };color:#162048;font-size:12px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;">Buka Instruksi Tugas →</button>
            <button id="rw-push-dismiss" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.3);background:transparent;color:#FFFFFF;font-size:12px;cursor:pointer;font-family:Poppins,sans-serif;">Tutup</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(banner);

    banner.querySelector("#rw-push-open").addEventListener("click", () => go("mem_03_detail_instruksi_tugas_satgas"));
    banner.querySelector("#rw-push-dismiss").addEventListener("click", () => banner.remove());
  }

  function openSatgasNotifCenter() {
    if (document.getElementById("rw-satgas-notif-modal")) return;
    const perm = "Notification" in window ? Notification.permission : "unsupported";
    const modal = document.createElement("div");
    modal.id = "rw-satgas-notif-modal";
    modal.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.5);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
    modal.innerHTML = `
      <div style="background:#FFFFFF;border-radius:20px;max-width:480px;width:100%;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.28);overflow:hidden;">
        <div style="background:#243472;color:#FFFFFF;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:11px;font-weight:600;color:#57BF94;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">Push Notification HP Satgas</div>
            <h3 style="margin:2px 0 0;font-size:17px;font-weight:700;font-family:Poppins,sans-serif;">Notifikasi Penugasan Real-Time</h3>
          </div>
          <button id="rw-sn-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
        </div>
        <div style="padding:20px 22px;display:flex;flex-direction:column;gap:14px;">
          <div style="padding:12px 14px;border-radius:12px;background:#E6F7F0;border:1px solid #57BF94;font-size:12px;color:#162048;">
            <strong style="font-family:Poppins,sans-serif;">Status Perangkat Satgas: Aktif (Selama Belum Logout)</strong><br/>
            Sistem tetap dapat mengirim notifikasi mendesak ke HP meskipun halaman web ditutup/di-minimize.
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              perm !== "granted" && perm !== "unsupported"
                ? `<button id="rw-sn-enable" style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid #243472;background:#EEF1FA;color:#243472;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Izinkan Push Browser/HP</button>`
                : ""
            }
            <button id="rw-sn-test-normal" style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid #D8E0EE;background:#F7F9FC;color:#162048;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Test Push Reguler</button>
            <button id="rw-sn-test-urgent" style="flex:1;padding:9px 12px;border-radius:10px;border:none;background:#ba1a1a;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;">🚨 Test Push URGENT</button>
          </div>
          <div style="border-top:1px solid #D8E0EE;padding-top:12px;display:flex;flex-direction:column;gap:8px;">
            <div style="padding:10px 12px;border-radius:10px;background:#ffdad6;border-left:4px solid #ba1a1a;font-size:12px;color:#162048;">
              <strong style="color:#93000a;font-family:Poppins,sans-serif;">URGENT • #TSK-031</strong> — Tutup Saluran Amblas 30cm (Gang Melati RT 03)
            </div>
            <div style="padding:10px 12px;border-radius:10px;background:#F7F9FC;border-left:4px solid #243472;font-size:12px;color:#162048;">
              <strong style="color:#243472;font-family:Poppins,sans-serif;">REGULER • #TSK-034</strong> — Pengecekan Lampu PJU Blok C2 RT 01
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector("#rw-sn-close").addEventListener("click", close);
    modal.addEventListener("click", (ev) => { if (ev.target === modal) close(); });

    const enableBtn = modal.querySelector("#rw-sn-enable");
    if (enableBtn) {
      enableBtn.addEventListener("click", () => {
        Notification.requestPermission().then((res) => {
          showToast(res === "granted" ? "Push Notifikasi HP/Browser diaktifkan!" : "Izin notifikasi ditolak browser.", res === "granted" ? "success" : "info");
          close();
        });
      });
    }
    modal.querySelector("#rw-sn-test-normal").addEventListener("click", () => {
      close();
      triggerSatgasPush("normal");
    });
    modal.querySelector("#rw-sn-test-urgent").addEventListener("click", () => {
      close();
      triggerSatgasPush("urgent");
    });
  }

  if (rolePrefix === "mem") {
    window.addEventListener("DOMContentLoaded", function () {
      // Auto-trigger urgent push preview once per Satgas login session on MEM-01
      if (currentFile === "mem_01_member_dashboard" && !sessionStorage.getItem("rw_satgas_urgent_shown")) {
        sessionStorage.setItem("rw_satgas_urgent_shown", "1");
        setTimeout(() => triggerSatgasPush("urgent"), 900);
      }
    });
  }

  // Register Service Worker (enables background OS/mobile push notifications when permitted)
  let swReg = null;
  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("../sw.js").then((r) => { swReg = r; }).catch(() => {});
  }

  function showNativePush(title, body, tag, requireInteraction, url) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const opts = { body, tag, requireInteraction: !!requireInteraction, data: { url } };
    if (swReg && swReg.showNotification) {
      swReg.showNotification(title, opts).catch(() => {});
    } else {
      try { new Notification(title, opts); } catch {}
    }
  }

  function openAdminNotifCenter() {
    if (document.getElementById("rw-admin-notif-modal")) return;
    const perm = "Notification" in window ? Notification.permission : "unsupported";
    const modal = document.createElement("div");
    modal.id = "rw-admin-notif-modal";
    modal.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
    modal.innerHTML = `
      <div style="background:#FFFFFF;border-radius:20px;max-width:540px;width:100%;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.28);overflow:hidden;">
        <div style="background:#243472;color:#FFFFFF;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:11px;font-weight:600;color:#57BF94;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">Push HP Pengurus RW • Berbasis Prioritas</div>
            <h3 style="margin:2px 0 0;font-size:17px;font-weight:700;font-family:Poppins,sans-serif;">Notifikasi Laporan &amp; Operasional</h3>
          </div>
          <button id="rw-an-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
        </div>
        <div style="padding:18px 22px;display:flex;flex-direction:column;gap:12px;max-height:75vh;overflow-y:auto;">
          <div style="padding:10px 14px;border-radius:12px;background:#E6F7F0;border:1px solid #57BF94;font-size:12px;color:#162048;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <strong style="font-family:Poppins,sans-serif;">Push HP Aktif (Selama Belum Logout)</strong><br/>
              <span style="color:#4A5878;">Tetap masuk ke layar HP walau web tidak dibuka.</span>
            </div>
            ${
              perm !== "granted" && perm !== "unsupported"
                ? `<button id="rw-an-enable" style="padding:7px 12px;border-radius:8px;border:none;background:#243472;color:#FFFFFF;font-size:11px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Izinkan Push HP</button>`
                : `<span style="padding:4px 10px;border-radius:999px;background:#57BF94;color:#162048;font-size:11px;font-weight:700;font-family:Poppins,sans-serif;">Push Aktif ✓</span>`
            }
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="rw-an-test-urgent" style="flex:1;padding:8px 12px;border-radius:10px;border:none;background:#ba1a1a;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;">🚨 Simulasi Push URGENT</button>
            <button id="rw-an-test-med" style="flex:1;padding:8px 12px;border-radius:10px;border:1px solid #D97706;background:#FEF3C7;color:#92400E;font-size:12px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;">⚠️ Simulasi Push SEDANG</button>
            <button id="rw-an-test-low" style="flex:1;padding:8px 12px;border-radius:10px;border:1px solid #D8E0EE;background:#F7F9FC;color:#243472;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">📋 Simulasi REGULER</button>
          </div>

          <!-- Priority-tagged items -->
          <div style="padding:12px 14px;border-radius:12px;background:#FFF8F7;border:1px solid #ffdad6;border-left:4px solid #ba1a1a;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#ba1a1a;color:#FFFFFF;font-size:10px;font-weight:700;font-family:Poppins,sans-serif;margin-bottom:4px;">🚨 PRIORITY: URGENT</span>
              <div style="font-size:13px;font-weight:700;color:#162048;font-family:Poppins,sans-serif;">Laporan Baru #RW-2026-015</div>
              <div style="font-size:12px;color:#4A5878;margin-top:2px;">Tutup saluran air amblas 30cm di Gang Melati RT 03 — risiko keselamatan warga.</div>
            </div>
            <button data-rw-an-go="adm_03_moderasi_detail_laporan" style="padding:7px 12px;border-radius:8px;border:none;background:#ba1a1a;color:#FFFFFF;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:Poppins,sans-serif;">Buka →</button>
          </div>

          <div style="padding:12px 14px;border-radius:12px;background:#FFFDF5;border:1px solid #FDE68A;border-left:4px solid #D97706;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#FEF3C7;color:#92400E;font-size:10px;font-weight:700;font-family:Poppins,sans-serif;margin-bottom:4px;">⚠️ PRIORITY: SEDANG</span>
              <div style="font-size:13px;font-weight:700;color:#162048;font-family:Poppins,sans-serif;">Bukti Tugas #TSK-031 Masuk</div>
              <div style="font-size:12px;color:#4A5878;margin-top:2px;">Satgas Sarpras mengunggah foto bukti perbaikan untuk ditinjau &amp; disetujui.</div>
            </div>
            <button data-rw-an-go="adm_06_task_detail_admin_review_bukti" style="padding:7px 12px;border-radius:8px;border:none;background:#243472;color:#FFFFFF;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:Poppins,sans-serif;">Buka →</button>
          </div>

          <div style="padding:12px 14px;border-radius:12px;background:#F7F9FC;border:1px solid #D8E0EE;border-left:4px solid #243472;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#E9ECF5;color:#243472;font-size:10px;font-weight:700;font-family:Poppins,sans-serif;margin-bottom:4px;">📋 PRIORITY: REGULER</span>
              <div style="font-size:13px;font-weight:700;color:#162048;font-family:Poppins,sans-serif;">3 Pendaftar Warga Baru</div>
              <div style="font-size:12px;color:#4A5878;margin-top:2px;">Akun warga baru menunggu validasi NIK &amp; domisili RT.</div>
            </div>
            <button data-rw-an-go="adm_07_verifikasi_warga_manajemen_anggota" style="padding:7px 12px;border-radius:8px;border:none;background:#243472;color:#FFFFFF;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:Poppins,sans-serif;">Buka →</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector("#rw-an-close").addEventListener("click", close);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) close();
      const b = ev.target.closest("[data-rw-an-go]");
      if (b) go(b.getAttribute("data-rw-an-go"));
    });

    const en = modal.querySelector("#rw-an-enable");
    if (en) {
      en.addEventListener("click", () => {
        Notification.requestPermission().then((res) => {
          showToast(res === "granted" ? "Push HP Pengurus RW aktif! Notifikasi siap dikirim ke layar HP." : "Izin notifikasi ditolak browser.", res === "granted" ? "success" : "info");
          close();
        });
      });
    }

    const showAdminPushBanner = (cfg) => {
      const old = document.getElementById("rw-satgas-push-banner");
      if (old) old.remove();
      const banner = document.createElement("div");
      banner.id = "rw-satgas-push-banner";
      banner.style.cssText = `position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:10002;width:min(460px,calc(100vw - 32px));background:${cfg.bg};color:#FFFFFF;border-radius:18px;padding:14px 16px;box-shadow:0 20px 50px rgba(22,32,72,0.38);border:2px solid ${cfg.border};font-family:Inter,sans-serif;`;
      banner.innerHTML = `
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <span style="padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;background:${cfg.pillBg};color:${cfg.pillColor};">${cfg.badge}</span>
              <span style="font-size:11px;opacity:0.85;">Baru saja • Lock Screen Push</span>
            </div>
            <div style="font-size:14px;font-weight:700;font-family:Poppins,sans-serif;margin-bottom:3px;">${cfg.title}</div>
            <div style="font-size:12px;line-height:1.45;opacity:0.95;">${cfg.body}</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:10px;">
              <button id="rw-ap-open" style="padding:6px 12px;border-radius:8px;border:none;background:#FFFFFF;color:#162048;font-size:12px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;">Buka Sekarang →</button>
              <button id="rw-ap-dismiss" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.35);background:transparent;color:#FFFFFF;font-size:12px;cursor:pointer;font-family:Poppins,sans-serif;">Tutup</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(banner);
      banner.querySelector("#rw-ap-open").addEventListener("click", () => go(cfg.target));
      banner.querySelector("#rw-ap-dismiss").addEventListener("click", () => banner.remove());
    };

    const triggerAdminPush = async (tier) => {
      close();
      if ("Notification" in window && Notification.permission === "default") {
        try { await Notification.requestPermission(); } catch {}
      }
      if (tier === "urgent") {
        playUrgentAlertSound();
        if (navigator.vibrate) navigator.vibrate([220, 100, 220]);
        showNativePush("🚨 [URGENT] Laporan #RW-2026-015", "Tutup saluran amblas 30cm di Gang Melati RT 03 — butuh moderasi segera!", "rw-adm-urgent", true, "/screens/adm_03_moderasi_detail_laporan.html");
        showAdminPushBanner({
          bg: "#93000a", border: "#ffdad6", pillBg: "#ffdad6", pillColor: "#93000a",
          badge: "🚨 PRIORITY: URGENT",
          title: "Laporan Baru #RW-2026-015",
          body: "Tutup saluran air amblas 30cm di Gang Melati RT 03 — risiko keselamatan warga, butuh tindakan segera!",
          target: "adm_03_moderasi_detail_laporan"
        });
      } else if (tier === "med") {
        showNativePush("⚠️ [SEDANG] Bukti Tugas #TSK-031", "Satgas mengunggah foto perbaikan — siap ditinjau RW.", "rw-adm-med", false, "/screens/adm_06_task_detail_admin_review_bukti.html");
        showAdminPushBanner({
          bg: "#92400E", border: "#FDE68A", pillBg: "#FEF3C7", pillColor: "#92400E",
          badge: "⚠️ PRIORITY: SEDANG",
          title: "Bukti Tugas #TSK-031 Masuk",
          body: "Satgas Sarpras mengunggah foto bukti perbaikan untuk ditinjau & disetujui Pengurus RW.",
          target: "adm_06_task_detail_admin_review_bukti"
        });
      } else {
        showNativePush("📋 [REGULER] 3 Pendaftar Warga Baru", "Menunggu validasi NIK & domisili RT di Direktori RW 05.", "rw-adm-low", false, "/screens/adm_07_verifikasi_warga_manajemen_anggota.html");
        showAdminPushBanner({
          bg: "#243472", border: "#57BF94", pillBg: "#57BF94", pillColor: "#162048",
          badge: "📋 PRIORITY: REGULER",
          title: "3 Pendaftar Warga Baru",
          body: "Akun warga baru menunggu validasi NIK & domisili RT di Direktori RW 05.",
          target: "adm_07_verifikasi_warga_manajemen_anggota"
        });
      }
    };

    modal.querySelector("#rw-an-test-urgent").addEventListener("click", () => triggerAdminPush("urgent"));
    modal.querySelector("#rw-an-test-med").addEventListener("click", () => triggerAdminPush("med"));
    modal.querySelector("#rw-an-test-low").addEventListener("click", () => triggerAdminPush("low"));
  }

  function openInfoModal(eyebrow, title, items) {
    const old = document.getElementById("rw-info-modal");
    if (old) old.remove();
    const modal = document.createElement("div");
    modal.id = "rw-info-modal";
    modal.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.52);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
    const listHtml = items
      .map(
        (it) => `<div style="padding:12px 14px;border-radius:12px;background:#F7F9FC;border:1px solid #D8E0EE;display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-size:13px;font-weight:700;color:#162048;font-family:Poppins,sans-serif;">${it.title}</div>
            <div style="font-size:12px;color:#4A5878;margin-top:2px;">${it.desc}</div>
          </div>
          ${it.go ? `<button data-rw-modal-go="${it.go}" style="padding:6px 12px;border-radius:8px;border:none;background:#243472;color:#FFFFFF;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:Poppins,sans-serif;">Buka →</button>` : ""}
        </div>`
      )
      .join("");
    modal.innerHTML = `
      <div style="background:#FFFFFF;border-radius:20px;max-width:500px;width:100%;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.28);overflow:hidden;">
        <div style="background:#243472;color:#FFFFFF;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:11px;font-weight:600;color:#57BF94;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">${eyebrow}</div>
            <h3 style="margin:2px 0 0;font-size:17px;font-weight:700;font-family:Poppins,sans-serif;">${title}</h3>
          </div>
          <button id="rw-im-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
        </div>
        <div style="padding:20px 22px;display:flex;flex-direction:column;gap:10px;max-height:65vh;overflow-y:auto;">${listHtml}</div>
      </div>
    `;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.querySelector("#rw-im-close").addEventListener("click", close);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) close();
      const b = ev.target.closest("[data-rw-modal-go]");
      if (b) go(b.getAttribute("data-rw-modal-go"));
    });
  }

  // ==========================================================
  // ADM-07 IN-PAGE VERIFICATION & REJECTION MODALS (No native confirm/prompt/alert)
  // ==========================================================
  if (currentFile === "adm_07_verifikasi_warga_manajemen_anggota") {
    let lastClickedRow = null;
    document.addEventListener("click", function (ev) {
      const btn = ev.target.closest("button");
      if (btn) lastClickedRow = btn.closest("tr") || btn.closest("[class*='grid']") || btn.parentElement?.parentElement;
    }, true);

    function markRowStatus(row, statusType, labelText) {
      if (!row) return;
      const isOk = statusType === "verified";
      row.style.backgroundColor = isOk ? "#F4FBF8" : "#FFF8F7";

      // Update STATUS badge
      const statusBadge = Array.from(row.querySelectorAll("span, div")).find((el) =>
        /pending verification|menunggu verifikasi/i.test((el.innerText || "").trim())
      );
      if (statusBadge) {
        statusBadge.innerText = isOk ? "Terverifikasi ✓" : "Ditolak ✕";
        statusBadge.style.backgroundColor = isOk ? "#E6F7F0" : "#ffdad6";
        statusBadge.style.color = isOk ? "#005138" : "#93000a";
        statusBadge.style.border = isOk ? "1px solid #57BF94" : "1px solid #ba1a1a";
        statusBadge.style.fontWeight = "700";
      }

      // Update TINDAKAN KEPENGURUSAN action buttons
      const actionBtns = Array.from(row.querySelectorAll("button")).filter((b) =>
        /verifikasi|tolak/i.test((b.innerText || "").trim())
      );
      if (actionBtns.length > 0 && actionBtns[0].parentElement) {
        const container = actionBtns[0].parentElement;
        actionBtns.forEach((b) => (b.style.display = "none"));
        const pill = document.createElement("span");
        pill.style.cssText = `display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;font-family:Poppins,sans-serif;background:${
          isOk ? "#57BF94" : "#ffdad6"
        };color:${isOk ? "#162048" : "#93000a"};`;
        pill.innerText = labelText;
        container.prepend(pill);
      }
    }

    const patchAdm07 = function () {
      window.approveCandidate = function (name, rt) {
        const targetRow = lastClickedRow;
        const old = document.getElementById("rw-verify-modal");
        if (old) old.remove();
        const modal = document.createElement("div");
        modal.id = "rw-verify-modal";
        modal.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
        modal.innerHTML = `
          <div style="background:#FFFFFF;border-radius:20px;max-width:460px;width:100%;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.28);overflow:hidden;">
            <div style="background:#243472;color:#FFFFFF;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-size:11px;font-weight:600;color:#57BF94;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">Verifikasi Warga RW 05</div>
                <h3 style="margin:2px 0 0;font-size:17px;font-weight:700;font-family:Poppins,sans-serif;">Konfirmasi Aktivasi Akun</h3>
              </div>
              <button id="rw-vm-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
            </div>
            <div style="padding:20px 22px;">
              <p style="margin:0 0 16px;font-size:14px;line-height:1.55;color:#162048;">
                Setujui pendaftaran <strong style="font-family:Poppins,sans-serif;">${name}</strong> sebagai warga resmi <strong style="font-family:Poppins,sans-serif;">${rt} / RW 05</strong>? Akun akan langsung aktif dan dapat mengakses layanan warga.
              </p>
              <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button id="rw-vm-cancel" style="padding:9px 16px;border-radius:10px;border:1px solid #D8E0EE;background:#FFFFFF;color:#4A5878;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Batal</button>
                <button id="rw-vm-confirm" style="padding:9px 18px;border-radius:10px;border:none;background:#243472;color:#FFFFFF;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Setujui & Aktifkan Akun</button>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        const close = () => modal.remove();
        modal.querySelector("#rw-vm-close").addEventListener("click", close);
        modal.querySelector("#rw-vm-cancel").addEventListener("click", close);
        modal.addEventListener("click", (ev) => { if (ev.target === modal) close(); });
        modal.querySelector("#rw-vm-confirm").addEventListener("click", () => {
          close();
          markRowStatus(targetRow, "verified", "Akun Aktif ✓");
          showToast(`Akun ${name} (${rt}) berhasil diverifikasi & aktif!`, "success");
        });
      };

      window.rejectCandidate = function (name) {
        const targetRow = lastClickedRow;
        const old = document.getElementById("rw-verify-modal");
        if (old) old.remove();
        const modal = document.createElement("div");
        modal.id = "rw-verify-modal";
        modal.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
        modal.innerHTML = `
          <div style="background:#FFFFFF;border-radius:20px;max-width:460px;width:100%;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.28);overflow:hidden;">
            <div style="background:#93000a;color:#FFFFFF;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-size:11px;font-weight:600;color:#ffdad6;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">Penolakan Berkas</div>
                <h3 style="margin:2px 0 0;font-size:17px;font-weight:700;font-family:Poppins,sans-serif;">Tolak Pendaftaran ${name}</h3>
              </div>
              <button id="rw-vm-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
            </div>
            <form id="rw-vm-reject-form" style="padding:20px 22px;display:flex;flex-direction:column;gap:14px;">
              <div>
                <label style="display:block;font-size:13px;font-weight:600;color:#162048;margin-bottom:6px;font-family:Poppins,sans-serif;">Alasan Penolakan (Wajib)</label>
                <textarea id="rw-vm-reason" rows="3" required placeholder="Misal: Bukti domisili kurang jelas / Salah wilayah RT..." style="width:100%;padding:10px 12px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;color:#162048;background:#F7F9FC;"></textarea>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" id="rw-vm-cancel" style="padding:9px 16px;border-radius:10px;border:1px solid #D8E0EE;background:#FFFFFF;color:#4A5878;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Batal</button>
                <button type="submit" style="padding:9px 18px;border-radius:10px;border:none;background:#ba1a1a;color:#FFFFFF;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Tolak Permohonan</button>
              </div>
            </form>
          </div>
        `;
        document.body.appendChild(modal);
        const close = () => modal.remove();
        modal.querySelector("#rw-vm-close").addEventListener("click", close);
        modal.querySelector("#rw-vm-cancel").addEventListener("click", close);
        modal.addEventListener("click", (ev) => { if (ev.target === modal) close(); });
        modal.querySelector("#rw-vm-reject-form").addEventListener("submit", (ev) => {
          ev.preventDefault();
          const reason = modal.querySelector("#rw-vm-reason").value.trim();
          close();
          markRowStatus(targetRow, "rejected", "Ditolak ✕");
          showToast(`Permohonan ${name} ditolak: "${reason}"`, "info");
        });
      };
    };
    patchAdm07();
    window.addEventListener("DOMContentLoaded", patchAdm07);
  }

  function downloadCsv(filename, rows) {
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openOcrTransactionModal() {
    if (document.getElementById("rw-ocr-modal")) return;
    const modal = document.createElement("div");
    modal.id = "rw-ocr-modal";
    modal.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(22,32,72,0.58);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,sans-serif;";
    modal.innerHTML = `
      <div style="background:#FFFFFF;border-radius:20px;max-width:600px;width:100%;max-height:90vh;overflow-y:auto;border:1px solid #D8E0EE;box-shadow:0 24px 60px rgba(22,32,72,0.3);overflow-x:hidden;">
        <div style="background:#243472;color:#FFFFFF;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:2;">
          <div>
            <div style="font-size:11px;font-weight:600;color:#57BF94;letter-spacing:0.06em;text-transform:uppercase;font-family:Poppins,sans-serif;">Smart OCR • Pencatatan Kas RW 05</div>
            <h3 style="margin:2px 0 0;font-size:17px;font-weight:700;font-family:Poppins,sans-serif;">Catat Transaksi Baru (Scan / Foto / Upload Invoice)</h3>
          </div>
          <button id="rw-ocr-close" style="background:rgba(255,255,255,0.14);border:none;color:#FFFFFF;width:30px;height:30px;border-radius:8px;cursor:pointer;font-weight:700;">✕</button>
        </div>
        <div style="padding:20px 22px;display:flex;flex-direction:column;gap:16px;">
          <!-- OCR Upload / Camera Zone -->
          <div style="border:2px dashed #94A5D5;border-radius:14px;background:#F7F9FC;padding:16px;text-align:center;">
            <div style="font-size:13px;font-weight:700;color:#243472;font-family:Poppins,sans-serif;margin-bottom:4px;">1. Scan / Foto / Upload Struk atau Invoice</div>
            <div style="font-size:12px;color:#4A5878;margin-bottom:12px;">Sistem OCR otomatis membaca Vendor, Tanggal, Nomor Bukti, &amp; Total Nominal.</div>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
              <button id="rw-ocr-cam-btn" type="button" style="padding:8px 14px;border-radius:10px;border:none;background:#243472;color:#FFFFFF;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">
                📷 Foto / Kamera
              </button>
              <label style="padding:8px 14px;border-radius:10px;background:#E9ECF5;color:#243472;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">
                📁 Upload Invoice (IMG/PDF)
                <input id="rw-ocr-file" type="file" accept="image/*,.pdf" style="display:none;" />
              </label>
              <button id="rw-ocr-demo" type="button" style="padding:8px 14px;border-radius:10px;border:1px solid #57BF94;background:#E6F7F0;color:#162048;font-size:12px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">✨ Simulasi Scan Nota</button>
            </div>
            <div id="rw-ocr-cam-box" style="display:none;margin-top:12px;background:#162048;border-radius:12px;padding:10px;text-align:center;">
              <video id="rw-ocr-video" autoplay playsinline style="width:100%;max-height:220px;border-radius:8px;object-fit:cover;background:#000;"></video>
              <div style="display:flex;justify-content:center;gap:8px;margin-top:8px;">
                <button id="rw-ocr-snap" type="button" style="padding:8px 16px;border-radius:8px;border:none;background:#57BF94;color:#162048;font-size:12px;font-weight:700;cursor:pointer;font-family:Poppins,sans-serif;">📸 Ambil Foto &amp; Scan OCR</button>
                <button id="rw-ocr-cam-stop" type="button" style="padding:8px 12px;border-radius:8px;border:1px solid rgba(255,255,255,0.3);background:transparent;color:#FFFFFF;font-size:12px;cursor:pointer;font-family:Poppins,sans-serif;">Tutup Kamera</button>
              </div>
            </div>
            <div id="rw-ocr-status" style="display:none;margin-top:12px;padding:10px 12px;border-radius:10px;background:#FFFFFF;border:1px solid #D8E0EE;text-align:left;font-size:12px;color:#162048;"></div>
          </div>

          <!-- Form Fields (Auto-filled by OCR) -->
          <form id="rw-ocr-form" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">Tipe Kas</label>
                <select id="rw-ocr-type" style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#F7F9FC;color:#162048;">
                  <option value="Pengeluaran">Pengeluaran Operasional</option>
                  <option value="Pemasukan">Penerimaan / Iuran Warga</option>
                </select>
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">Kategori</label>
                <select id="rw-ocr-cat" style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#F7F9FC;color:#162048;">
                  <option value="Sarpras &amp; Pemeliharaan">Sarpras &amp; Pemeliharaan</option>
                  <option value="PJU &amp; Kelistrikan">PJU &amp; Kelistrikan</option>
                  <option value="Kebersihan &amp; Sanitasi">Kebersihan &amp; Sanitasi</option>
                  <option value="Iuran Rutin Warga">Iuran Rutin Warga</option>
                </select>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">No. Invoice / Bukti</label>
                <input id="rw-ocr-inv" type="text" required placeholder="INV-2026-..." style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#FFFFFF;color:#162048;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">Tanggal Transaksi</label>
                <input id="rw-ocr-date" type="date" required value="2026-05-21" style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#FFFFFF;color:#162048;" />
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">Vendor / Sumber Dana</label>
                <input id="rw-ocr-vendor" type="text" required placeholder="Nama Toko / Penyetor" style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#FFFFFF;color:#162048;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">Nominal (Rp)</label>
                <input id="rw-ocr-amount" type="number" required placeholder="485000" style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#FFFFFF;color:#162048;font-weight:700;" />
              </div>
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:600;color:#162048;margin-bottom:4px;font-family:Poppins,sans-serif;">Uraian Transaksi (Hasil Ekstraksi OCR)</label>
              <textarea id="rw-ocr-desc" rows="2" required placeholder="Detail item dari invoice..." style="width:100%;padding:8px 10px;border:1px solid #D8E0EE;border-radius:10px;font-size:13px;background:#FFFFFF;color:#162048;"></textarea>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:10px;padding-top:6px;">
              <button type="button" id="rw-ocr-cancel" style="padding:9px 16px;border-radius:10px;border:1px solid #D8E0EE;background:#FFFFFF;color:#4A5878;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Batal</button>
              <button type="submit" style="padding:9px 18px;border-radius:10px;border:none;background:#243472;color:#FFFFFF;font-size:13px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif;">Simpan ke Buku Kas</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const statusBox = modal.querySelector("#rw-ocr-status");

    function loadScript(src) {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement("script");
        s.src = src;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }

    function parseInvoiceText(rawText, fileName) {
      const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const full = lines.join("\n");

      // 1. Invoice Number
      let inv = "";
      const invMatch =
        full.match(/(?:no\.?\s*invoice|invoice\s*(?:no\.?|#|number)?|no\.?\s*nota|no\.?\s*faktur|ref)\s*[:#\-]?\s*([A-Z0-9\-\/]{4,30})/i) ||
        full.match(/\b(INV[\-\/][A-Z0-9\-\/]{3,25})\b/i);
      if (invMatch) inv = invMatch[1].trim();
      if (!inv) inv = "INV-" + fileName.replace(/\.[^.]+$/, "").slice(0, 12).toUpperCase().replace(/[^A-Z0-9]/g, "-");

      // 2. Date -> YYYY-MM-DD
      let dateStr = "2026-05-21";
      const isoMatch = full.match(/\b(20\d{2})[-\/](\d{1,2})[-\/](\d{1,2})\b/);
      const dmyMatch = full.match(/\b(\d{1,2})[-\/](\d{1,2})[-\/](20\d{2})\b/);
      const idMonthMatch = full.match(/\b(\d{1,2})\s+(januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\s+(20\d{2})\b/i);
      const monthMap = { januari: "01", jan: "01", februari: "02", feb: "02", maret: "03", mar: "03", april: "04", apr: "04", mei: "05", may: "05", juni: "06", jun: "06", juli: "07", jul: "07", agustus: "08", aug: "08", september: "09", sep: "09", oktober: "10", oct: "10", november: "11", nov: "11", desember: "12", dec: "12" };
      if (isoMatch) {
        dateStr = `${isoMatch[1]}-${isoMatch[2].padStart(2, "0")}-${isoMatch[3].padStart(2, "0")}`;
      } else if (dmyMatch) {
        dateStr = `${dmyMatch[3]}-${dmyMatch[2].padStart(2, "0")}-${dmyMatch[1].padStart(2, "0")}`;
      } else if (idMonthMatch) {
        const m = monthMap[idMonthMatch[2].toLowerCase()] || "05";
        dateStr = `${idMonthMatch[3]}-${m}-${idMonthMatch[1].padStart(2, "0")}`;
      }

      // 3. Total Amount (prefer Grand Total / Total, else largest Rp/numeric currency)
      let amount = 0;
      const totalLineMatch = full.match(/(?:grand\s*total|total\s*(?:bayar|tagihan|harga|amount)?|jumlah\s*total|subtotal)\s*[:=]?\s*(?:rp\.?|idr)?\s*([\d.,]{3,})/i);
      const parseNum = (s) => {
        const cleaned = s.replace(/[^\d.,]/g, "");
        // Handle Indonesian 485.000 vs 485,000.00
        if (/\.\d{3}$/.test(cleaned) && !/,/.test(cleaned)) return parseInt(cleaned.replace(/\./g, ""), 10) || 0;
        if (/,\d{2}$/.test(cleaned)) return parseInt(cleaned.replace(/,\d{2}$/, "").replace(/[.,]/g, ""), 10) || 0;
        if (/\.\d{2}$/.test(cleaned)) return parseInt(cleaned.replace(/\.\d{2}$/, "").replace(/[.,]/g, ""), 10) || 0;
        return parseInt(cleaned.replace(/[.,]/g, ""), 10) || 0;
      };
      if (totalLineMatch) {
        amount = parseNum(totalLineMatch[1]);
      }
      if (!amount) {
        const allRp = Array.from(full.matchAll(/(?:rp\.?|idr)\s*([\d.,]{3,})/gi)).map((m) => parseNum(m[1]));
        if (allRp.length) amount = Math.max(...allRp);
      }

      // 4. Vendor / Store name (skip generic "INVOICE" header line)
      let vendor = lines.find((l) => l.length > 2 && !/^(invoice|nota|faktur|receipt|kwitansi|bill\s*to|tanggal|date)/i.test(l)) || "Vendor Terdeteksi OCR";
      if (vendor.length > 48) vendor = vendor.slice(0, 48);

      // 5. Description summary
      const descLines = lines.filter((l) => l !== vendor && l.length > 4).slice(0, 3).join(" | ");
      const desc = descLines ? descLines.slice(0, 180) : `Transaksi dari ${fileName}`;

      return { inv, dateStr, amount, vendor, desc, rawPreview: full.slice(0, 350) };
    }

    function applyParsedToForm(parsed, sourceName, accuracyLabel) {
      modal.querySelector("#rw-ocr-inv").value = parsed.inv;
      modal.querySelector("#rw-ocr-date").value = parsed.dateStr;
      modal.querySelector("#rw-ocr-vendor").value = parsed.vendor;
      if (parsed.amount > 0) modal.querySelector("#rw-ocr-amount").value = String(parsed.amount);
      modal.querySelector("#rw-ocr-desc").value = parsed.desc;
      statusBox.style.backgroundColor = "#E6F7F0";
      statusBox.style.borderColor = "#57BF94";
      statusBox.innerHTML = `
        <strong style="color:#005138;font-family:Poppins,sans-serif;">✓ ${accuracyLabel}</strong> — Data dari <em>${sourceName}</em> berhasil diekstrak ke form.
        ${parsed.rawPreview ? `<details style="margin-top:6px;"><summary style="cursor:pointer;font-size:11px;color:#243472;font-weight:600;">Lihat Teks Terbaca OCR</summary><pre style="white-space:pre-wrap;font-size:11px;background:#FFFFFF;padding:8px;border-radius:8px;margin-top:4px;max-height:110px;overflow:auto;border:1px solid #D8E0EE;">${parsed.rawPreview.replace(/</g, "&lt;")}</pre></details>` : ""}
      `;
    }

    async function extractRealFile(file) {
      statusBox.style.display = "block";
      statusBox.style.backgroundColor = "#FFFFFF";
      statusBox.style.borderColor = "#D8E0EE";
      statusBox.innerHTML = `<strong style="color:#243472;font-family:Poppins,sans-serif;">🔍 Membaca "${file.name}" secara real-time...</strong><div style="margin-top:6px;height:6px;background:#EDF1F7;border-radius:999px;overflow:hidden;"><div id="rw-ocr-bar" style="width:35%;height:100%;background:#57BF94;transition:width 0.4s;"></div></div>`;

      try {
        let extractedText = "";
        const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);

        if (isPdf) {
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          const buf = await file.arrayBuffer();
          const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
          for (let p = 1; p <= Math.min(pdf.numPages, 3); p++) {
            const page = await pdf.getPage(p);
            const content = await page.getTextContent();
            // Group items by Y coordinate to preserve lines
            const rows = {};
            content.items.forEach((it) => {
              const y = Math.round(it.transform[5] / 4) * 4;
              if (!rows[y]) rows[y] = [];
              rows[y].push(it.str);
            });
            const sortedYs = Object.keys(rows).map(Number).sort((a, b) => b - a);
            extractedText += sortedYs.map((y) => rows[y].join(" ")).join("\n") + "\n";
          }

          // If scanned PDF (no embedded text), render page 1 to canvas and run Tesseract OCR
          if (extractedText.trim().length < 15) {
            const page = await pdf.getPage(1);
            const vp = page.getViewport({ scale: 2 });
            const canvas = document.createElement("canvas");
            canvas.width = vp.width;
            canvas.height = vp.height;
            await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
            await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
            const res = await window.Tesseract.recognize(canvas, "ind+eng");
            extractedText = res.data.text || "";
          }
        } else {
          // Image file -> Tesseract.js OCR
          await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
          const bar = modal.querySelector("#rw-ocr-bar");
          if (bar) bar.style.width = "65%";
          const res = await window.Tesseract.recognize(file, "ind+eng");
          extractedText = res.data.text || "";
        }

        const bar = modal.querySelector("#rw-ocr-bar");
        if (bar) bar.style.width = "100%";

        if (!extractedText.trim()) {
          throw new Error("Teks tidak terbaca dari file ini.");
        }
        const parsed = parseInvoiceText(extractedText, file.name);
        applyParsedToForm(parsed, file.name, "OCR / Ekstraksi Teks Selesai");
      } catch (err) {
        statusBox.style.backgroundColor = "#FFF8F7";
        statusBox.style.borderColor = "#ba1a1a";
        statusBox.innerHTML = `<strong style="color:#93000a;">Gagal membaca otomatis (${err.message || "Format tidak didukung"}).</strong> Silakan isi manual di bawah atau gunakan tombol <em>Simulasi Scan Nota</em>.`;
      }
    }

    const runDemoOcr = () => {
      statusBox.style.display = "block";
      statusBox.innerHTML = `<strong style="color:#243472;font-family:Poppins,sans-serif;">🔍 Memindai nota demo dengan OCR...</strong>`;
      setTimeout(() => {
        applyParsedToForm(
          {
            inv: "INV-2026-0521-TB",
            dateStr: "2026-05-21",
            amount: 485000,
            vendor: "TB. Maju Jaya Bangunan",
            desc: "Pembelian 2 sak semen, pasir, & plat besi penutup saluran Gang Melati (Ref #TSK-031)",
            rawPreview: "TB. MAJU JAYA BANGUNAN\nINV-2026-0521-TB | 21/05/2026\n2x Semen 50kg + Plat Besi\nTotal: Rp 485.000"
          },
          "nota-tb-maju-jaya-21mei.jpg",
          "Simulasi OCR Selesai (Akurasi 98.4%)"
        );
      }, 500);
    };

    let activeStream = null;
    const camBox = modal.querySelector("#rw-ocr-cam-box");
    const camVideo = modal.querySelector("#rw-ocr-video");
    const stopCam = () => {
      if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
        activeStream = null;
      }
      camBox.style.display = "none";
    };

    modal.querySelector("#rw-ocr-cam-btn").addEventListener("click", async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Browser tidak mendukung akses kamera langsung. Gunakan tombol Upload Invoice.", "info");
        return;
      }
      try {
        activeStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } } });
        camVideo.srcObject = activeStream;
        camBox.style.display = "block";
      } catch (err) {
        showToast("Izin kamera ditolak atau kamera tidak ditemukan. Silakan izinkan kamera di browser.", "info");
      }
    });

    modal.querySelector("#rw-ocr-cam-stop").addEventListener("click", stopCam);

    modal.querySelector("#rw-ocr-snap").addEventListener("click", () => {
      if (!camVideo.videoWidth) return;
      const canvas = document.createElement("canvas");
      canvas.width = camVideo.videoWidth;
      canvas.height = camVideo.videoHeight;
      canvas.getContext("2d").drawImage(camVideo, 0, 0);
      stopCam();
      canvas.toBlob((blob) => {
        if (blob) {
          const capturedFile = new File([blob], "kamera-invoice-scan.png", { type: "image/png" });
          extractRealFile(capturedFile);
        }
      }, "image/png");
    });

    modal.querySelector("#rw-ocr-file").addEventListener("change", (ev) => {
      if (ev.target.files && ev.target.files[0]) extractRealFile(ev.target.files[0]);
    });
    modal.querySelector("#rw-ocr-demo").addEventListener("click", runDemoOcr);

    const close = () => { stopCam(); modal.remove(); };
    modal.querySelector("#rw-ocr-close").addEventListener("click", close);
    modal.querySelector("#rw-ocr-cancel").addEventListener("click", close);
    modal.addEventListener("click", (ev) => { if (ev.target === modal) close(); });

    modal.querySelector("#rw-ocr-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const inv = modal.querySelector("#rw-ocr-inv").value.trim();
      const vendor = modal.querySelector("#rw-ocr-vendor").value.trim();
      const amt = parseInt(modal.querySelector("#rw-ocr-amount").value, 10) || 0;
      const desc = modal.querySelector("#rw-ocr-desc").value.trim();
      const tipe = modal.querySelector("#rw-ocr-type").value;
      const fmtAmt = "Rp " + amt.toLocaleString("id-ID");

      // Prepend new row into ADM-10 table if present
      const tbody = document.querySelector("table tbody");
      if (tbody) {
        const tr = document.createElement("tr");
        tr.style.backgroundColor = "#F4FBF8";
        tr.innerHTML = `
          <td class="px-4 py-3 text-xs font-semibold text-primary">#TRX-OCR-NEW<div style="font-size:10px;color:#005138;font-weight:700;">✓ OCR Verified</div></td>
          <td class="px-4 py-3 text-xs text-on-surface">${modal.querySelector("#rw-ocr-date").value}</td>
          <td class="px-4 py-3 text-xs text-on-surface"><strong>${vendor}</strong><br/><span style="color:#4A5878;">${desc}</span></td>
          <td class="px-4 py-3 text-xs"><span style="padding:2px 8px;border-radius:999px;background:#EEF1FA;color:#243472;font-weight:600;">${inv}</span></td>
          <td class="px-4 py-3 text-xs font-bold" style="color:${tipe === "Pemasukan" ? "#005138" : "#ba1a1a"};">${tipe === "Pemasukan" ? "+" : "-"}${fmtAmt}</td>
          <td class="px-4 py-3 text-xs"><span style="padding:2px 8px;border-radius:999px;background:#E6F7F0;color:#005138;font-weight:700;">Tercatat</span></td>
        `;
        tbody.prepend(tr);
      }
      close();
      showToast(`Transaksi ${inv} (${fmtAmt}) berhasil disimpan ke Buku Kas RW 05!`, "success");
    });
  }

  // Global click handler (capture phase so inline onclick on PUB-02 can be intercepted when logged in)
  document.addEventListener("click", function (e) {
    // 1. Check [data-path]
    const pathEl = e.target.closest("[data-path]");
    if (pathEl) {
      const dp = pathEl.getAttribute("data-path");
      if (dp === "notifikasi-penugasan") {
        e.preventDefault();
        openSatgasNotifCenter();
        return;
      }
      if (dp === "riwayat-pengerjaan-dan-bukti") {
        e.preventDefault();
        openInfoModal("RIWAYAT PENGERJAAN & BUKTI", "Arsip Tugas Selesai — Agus Hermanto", [
          { title: "#TSK-029 • Perbaikan Lampu PJU Blok B2 RT 02", desc: "Selesai 17 Mei 2026 • Foto Before–After terverifikasi Pengurus RW (SLA: Tepat Waktu).", go: "mem_03_detail_instruksi_tugas_satgas" },
          { title: "#TSK-027 • Pembersihan Saluran Air Gang Kenanga", desc: "Selesai 14 Mei 2026 • Bukti pengerjaan disetujui & dikonfirmasi warga.", go: "mem_03_detail_instruksi_tugas_satgas" },
          { title: "#TSK-025 • Penambalan Jalan Berlubang Depan Pos Ronda", desc: "Selesai 10 Mei 2026 • Arsip dokumentasi lengkap tersimpan.", go: "mem_04_update_tugas_satgas_lapangan" }
        ]);
        return;
      }
      if (dp === "notifikasi-sistem") {
        e.preventDefault();
        openAdminNotifCenter();
        return;
      }
      if (dp === "panduan-sop-lapangan-dan-k3") {
        e.preventDefault();
        openInfoModal("SOP & K3 SATGAS RW 05", "Panduan Keselamatan & Tugas Lapangan", [
          { title: "1. Wajib APD Dasar Lapangan", desc: "Gunakan rompi visibilitas, sarung tangan kerja, dan sepatu safety untuk pekerjaan drainase/listrik." },
          { title: "2. Dokumentasi Foto Before–After", desc: "Ambil foto kondisi awal sebelum pengerjaan dan foto hasil akhir yang jelas beserta timestamp.", go: "mem_04_update_tugas_satgas_lapangan" },
          { title: "3. Eskalasi Darurat / Urgent", desc: "Untuk bahaya listrik/infrastruktur berat, amankan perimeter dan lapor Ketua RW via tiket.", go: "mem_03_detail_instruksi_tugas_satgas" }
        ]);
        return;
      }
      if (dp === "panduan-audit-rw") {
        e.preventDefault();
        openInfoModal("TATA KELOLA RW 05", "Panduan Audit & Moderasi Laporan", [
          { title: "1. Verifikasi Faktual 1×24 Jam", desc: "Pastikan kategori, lokasi RT/RW, dan privasi identitas pelapor sesuai standar." },
          { title: "2. Disposisi ke Satgas", desc: "Teruskan laporan valid menjadi tiket tugas lapangan dengan prioritas jelas.", go: "adm_04_buat_tugas_baru_disposisi_lapangan" },
          { title: "3. Masa Konfirmasi Warga 7 Hari", desc: "Warga berhak menyetujui atau menyanggah hasil perbaikan dengan bukti foto." }
        ]);
        return;
      }
      if (dp === "bantuan" || dp === "bantuan-privasi") {
        e.preventDefault();
        openInfoModal("KEPATUHAN UU PDP", "Pusat Bantuan & Privasi Warga", [
          { title: "Identitas Pelapor Fleksibel", desc: "Warga dapat memilih mode Anonim/Disamarkan pada laporan publik." },
          { title: "Kontak Kelembagaan Resmi", desc: "Nomor HP pribadi & alamat rumah tidak dipublikasikan; layanan mengacu pada Balai RW 05.", go: "pub_05_organization_detail" }
        ]);
        return;
      }
      const dest = resolvePath(dp);
      if (dest) {
        e.preventDefault();
        go(dest);
        return;
      }
    }

    const el = e.target.closest("button, a");
    if (!el) return;
    if (el.closest("#rw-prototype-switcher") || el.closest("#rw-sanggahan-modal") || el.closest("#rw-satgas-notif-modal") || el.closest("#rw-satgas-push-banner") || el.closest("#rw-info-modal") || el.closest("#rw-verify-modal") || el.closest("#rw-ocr-modal") || el.closest("#rw-admin-notif-modal")) return;

    const txt = (el.innerText || "").replace(/\s+/g, " ").toLowerCase().trim();

    // 2. Login portal (pub_06) quick-role cards
    if (currentFile === "pub_06_login_portal_ruangwarga") {
      const redirectAfter = localStorage.getItem("rw_redirect_after_login");
      if (txt.includes("budi santoso") || txt.includes("warga asli") || txt.includes("masuk ke akun")) {
        e.preventDefault();
        saveSession({ role: "warga", name: "Budi Santoso" });
        if (redirectAfter) {
          localStorage.removeItem("rw_redirect_after_login");
          return go(redirectAfter);
        }
        return go("res_01_resident_dashboard");
      }
      if (txt.includes("sukirman") || txt.includes("pengurus rw")) {
        e.preventDefault();
        saveSession({ role: "admin", name: "Pak H. Sukirman" });
        localStorage.removeItem("rw_redirect_after_login");
        return go("adm_01_administrator_dashboard");
      }
      if (txt.includes("agus hermanto") || txt.includes("satgas")) {
        e.preventDefault();
        saveSession({ role: "satgas", name: "Agus Hermanto" });
        localStorage.removeItem("rw_redirect_after_login");
        return go("mem_01_member_dashboard");
      }
      if (txt.includes("kembali ke halaman beranda")) {
        e.preventDefault();
        return go("pub_01_landing_page");
      }
    }

    // 2b. PUB-02 & PUB-03 "Dukung" button: allow directly if logged in, otherwise prompt login + remember return URL
    if (currentFile === "pub_02_public_report_listing" || currentFile === "pub_03_public_report_detail") {
      if (txt.includes("masuk untuk mendukung")) {
        e.preventDefault();
        localStorage.setItem("rw_redirect_after_login", currentFile);
        return go("pub_06_login_portal_ruangwarga");
      }
      if (txt.includes("bagi aduan") || txt.includes("bagikan")) {
        e.preventDefault();
        if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
        showToast("Tautan laporan publik berhasil disalin ke clipboard!", "success");
        return;
      }
      const isDukungBtn =
        (el.getAttribute("onclick") || "").includes("showGuestSupportPrompt") ||
        /\b(dukung|didukung)\b/i.test(txt);
      if (isDukungBtn) {
        const session = getSession();
        if (session) {
          e.preventDefault();
          e.stopPropagation();
          const already = el.dataset.supported === "1";
          if (already) {
            showToast("Anda sudah memberikan dukungan untuk laporan ini (1 warga = 1 suara).", "info");
            return;
          }
          el.dataset.supported = "1";
          el.innerHTML = '<span class="material-symbols-outlined text-[18px]">thumb_up</span><span>Laporan Didukung ✓</span>';
          el.style.backgroundColor = "#57BF94";
          el.style.color = "#162048";
          el.style.borderColor = "#57BF94";

          const scope = el.closest(".report-card") || el.closest("aside") || el.parentElement?.parentElement || document.body;
          const numEl = Array.from(scope.querySelectorAll("span, div, p")).find((s) =>
            /^\d+$/.test((s.innerText || "").trim()) && parseInt(s.innerText.trim(), 10) > 0
          );
          if (numEl) {
            numEl.innerText = String((parseInt(numEl.innerText.trim(), 10) || 0) + 1);
          }
          showToast(`Dukungan tercatat sebagai ${session.name} (1 warga = 1 suara).`, "success");
          return;
        } else if (currentFile === "pub_03_public_report_detail") {
          e.preventDefault();
          localStorage.setItem("rw_redirect_after_login", "pub_03_public_report_detail");
          showToast("Silakan masuk terlebih dahulu untuk memberikan dukungan.", "info");
          setTimeout(() => go("pub_06_login_portal_ruangwarga"), 700);
          return;
        } else {
          localStorage.setItem("rw_redirect_after_login", "pub_02_public_report_listing");
        }
      }
      if (txt.includes("masuk sekarang")) {
        localStorage.setItem("rw_redirect_after_login", currentFile);
      }
    }

    // 3. Inline "Verifikasi" button on ADM-01 Verifikasi Warga Baru
    if (txt === "verifikasi" && currentFile === "adm_01_administrator_dashboard") {
      e.preventDefault();
      el.innerText = "Terverifikasi ✓";
      el.style.backgroundColor = "#57BF94";
      el.style.color = "#162048";
      el.disabled = true;
      showToast("Akun warga berhasil diverifikasi ke direktori RW 05!", "success");
      return;
    }

    // 4. Smart routing by button/link text across dashboards & screens
    if (txt.includes("buat tugas baru") || txt.includes("tugaskan satgas") || txt.includes("disposisi")) {
      e.preventDefault();
      return go("adm_04_buat_tugas_baru_disposisi_lapangan");
    }
    if (txt.includes("buat laporan baru") || txt.includes("+ buat laporan")) {
      e.preventDefault();
      return go("res_02_create_report");
    }
    if (txt.includes("lihat semua") && rolePrefix === "adm") {
      e.preventDefault();
      return go("adm_02_manajemen_laporan_warga");
    }
    if (txt.includes("tinjau & verifikasi") || txt.includes("proses & tanggapi") || txt.includes("buka tiket")) {
      e.preventDefault();
      return go("adm_03_moderasi_detail_laporan");
    }
    if (txt.includes("setujui & kirim ke warga") || txt.includes("minta revisi bukti")) {
      e.preventDefault();
      return go("adm_06_task_detail_admin_review_bukti");
    }
    if (txt.includes("kelola direktori kependudukan")) {
      e.preventDefault();
      return go("adm_07_verifikasi_warga_manajemen_anggota");
    }
    if (txt.includes("lihat buku kas")) {
      e.preventDefault();
      return go("adm_09_dasbor_keuangan_lingkungan_rw_05");
    }
    if (txt.includes("catat mutasi") || txt.includes("catat transaksi")) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (currentFile === "adm_10_manajemen_transaksi_buku_kas_rw_05") {
        openOcrTransactionModal();
      } else {
        return go("adm_10_manajemen_transaksi_buku_kas_rw_05");
      }
      return;
    }
    if (txt.includes("ekspor rekapitulasi")) {
      e.preventDefault();
      downloadCsv("rekapitulasi-warga-rw05.csv", [
        ["Nama", "RT/RW", "Status", "Peran"],
        ["Siti Aminah", "RT 03 / RW 05", "Pending Verification", "Warga"],
        ["Hendro Kusumo", "RT 01 / RW 05", "Pending Verification", "Warga"],
        ["Rian Pratama", "RT 02 / RW 05", "Pending Verification", "Warga"],
        ["Budi Santoso", "RT 01 / RW 05", "Terverifikasi", "Warga"],
        ["Agus Hermanto", "RT 03 / RW 05", "Aktif", "Satgas Sarpras"]
      ]);
      showToast("File CSV Rekapitulasi Warga RW 05 berhasil diunduh!", "success");
      return;
    }
    if (txt.includes("unduh laporan audit kas")) {
      e.preventDefault();
      downloadCsv("laporan-audit-kas-rw05-mei2026.csv", [
        ["ID Transaksi", "Tanggal", "Uraian", "Tipe", "Nominal (Rp)", "Status"],
        ["TRX-2026-041", "2026-05-20", "Iuran Warga RT 01-05 Mei 2026", "Pemasukan", "14850000", "Tercatat"],
        ["TRX-2026-040", "2026-05-18", "Perbaikan PJU & Material Sarpras (#TSK-031)", "Pengeluaran", "-5685000", "Tercatat"]
      ]);
      showToast("Laporan Audit Kas RW 05 (CSV) berhasil diunduh!", "success");
      return;
    }
    if (txt.includes("atur peran satgas")) {
      e.preventDefault();
      openInfoModal("MANAJEMEN PERAN SATGAS", "Penugasan Anggota Satgas RW 05", [
        { title: "Agus Hermanto — Koordinator Sarpras", desc: "Status: Aktif Lapangan • RT 03 / RW 05", go: "mem_02_daftar_tugas_satgas_lapangan" },
        { title: "Joko Susilo — Satgas Kebersihan & Drainase", desc: "Status: Aktif Lapangan • RT 02 / RW 05" }
      ]);
      return;
    }
    if (txt.includes("buka semua log keamanan")) {
      e.preventDefault();
      return go("adm_08_manajemen_profil_organisasi_rw_05");
    }
    if (txt.includes("konfirmasi hasil") || (txt.includes("konfirmasi selesai") && currentFile !== "res_06_report_confirmation")) {
      e.preventDefault();
      return go("res_06_report_confirmation");
    }
    if (currentFile === "res_06_report_confirmation" && txt.includes("konfirmasi selesai")) {
      e.preventDefault();
      const cb = document.querySelector('input[type="checkbox"]');
      if (cb && !cb.checked) {
        cb.checked = true;
      }
      el.innerText = "Terkonfirmasi Selesai (Resolved) ✓";
      el.style.backgroundColor = "#57BF94";
      el.style.color = "#162048";
      el.disabled = true;
      showToast("Laporan resmi dinyatakan Selesai (Resolved). Terima kasih atas konfirmasi Anda!", "success");
      return;
    }
    if (txt.includes("ajukan sanggahan") || txt.includes("sanggah")) {
      e.preventDefault();
      openSanggahanModal();
      return;
    }
    if (txt.includes("lihat daftar tugas saya")) {
      e.preventDefault();
      return go("mem_02_daftar_tugas_satgas_lapangan");
    }
    if (
      txt.includes("mulai tindakan lapangan") ||
      txt.includes("mulai pengerjaan lapangan") ||
      txt.includes("mulai & perbarui progres") ||
      txt.includes("update progres") ||
      txt.includes("kirim bukti cepat")
    ) {
      e.preventDefault();
      return go("mem_04_update_tugas_satgas_lapangan");
    }
    if (txt.includes("detail instruksi") || txt.includes("lihat berkas pengajuan") || txt.includes("arsip dokumentasi")) {
      e.preventDefault();
      return go("mem_03_detail_instruksi_tugas_satgas");
    }
    if (txt.includes("lihat rute patroli")) {
      e.preventDefault();
      openInfoModal("RUTE PATROLI SATGAS RW 05", "Titik Kontrol Malam & Siaga", [
        { title: "Pos 1 — Gerbang Utama & Pos Ronda RT 01", desc: "Pengecekan portal & CCTV gerbang pukul 21.00 WIB." },
        { title: "Pos 2 — Gang Melati RT 03", desc: "Pemantauan titik saluran air amblas (#TSK-031) & pasang rambu aman.", go: "mem_03_detail_instruksi_tugas_satgas" },
        { title: "Pos 3 — Balai RW 05 & Blok C", desc: "Pengecekan PJU & laporan akhir patroli." }
      ]);
      return;
    }
    if (txt.includes("baca dokumen sop lengkap")) {
      e.preventDefault();
      openInfoModal("SOP & K3 SATGAS RW 05", "Panduan Keselamatan & Tugas Lapangan", [
        { title: "1. Wajib APD Dasar Lapangan", desc: "Gunakan rompi visibilitas, sarung tangan kerja, dan sepatu safety untuk pekerjaan drainase/listrik." },
        { title: "2. Dokumentasi Foto Before–After", desc: "Ambil foto kondisi awal sebelum pengerjaan dan foto hasil akhir yang jelas beserta timestamp.", go: "mem_04_update_tugas_satgas_lapangan" },
        { title: "3. Eskalasi Darurat / Urgent", desc: "Untuk bahaya listrik/infrastruktur berat, amankan perimeter dan lapor Ketua RW via tiket.", go: "mem_03_detail_instruksi_tugas_satgas" }
      ]);
      return;
    }
    if (txt.includes("lihat laporan warga")) {
      e.preventDefault();
      return go("pub_02_public_report_listing");
    }

    // Form submit flows
    if (currentFile === "res_02_create_report" && (txt.includes("kirim laporan") || txt.includes("submit"))) {
      e.preventDefault();
      return go("res_03_submission_success");
    }
    if (currentFile === "adm_04_buat_tugas_baru_disposisi_lapangan" && (txt.includes("simpan") || txt.includes("buat tugas") || txt.includes("kirim"))) {
      e.preventDefault();
      return go("adm_05_manajemen_tugas_lapangan");
    }
    if (currentFile === "mem_04_update_tugas_satgas_lapangan" && (txt.includes("simpan") || txt.includes("kirim") || txt.includes("selesai"))) {
      e.preventDefault();
      return go("mem_02_daftar_tugas_satgas_lapangan");
    }

    // Modal close / SOP modal on MEM-01
    if (txt.includes("tutup panduan") || txt.includes("saya paham & siap kerja")) {
      e.preventDefault();
      const modal = el.closest(".fixed");
      if (modal) modal.style.display = "none";
      showToast("Panduan SOP & APD dicatat.", "success");
      return;
    }
    if (txt.includes("lihat arahan sop")) {
      e.preventDefault();
      const modal = Array.from(document.querySelectorAll(".fixed")).find((m) => (m.innerText || "").includes("SOP"));
      if (modal) modal.style.display = "flex";
      else showToast("Panduan SOP & K3 Satgas RW 05 aktif.", "info");
      return;
    }

    // 5. Helpful interactive feedback for remaining inline action buttons
    if (txt.includes("tolak / rujuk")) {
      e.preventDefault();
      showToast("Membuka panel moderasi penolakan/rujukan laporan...", "info");
      setTimeout(() => go("adm_03_moderasi_detail_laporan"), 600);
      return;
    }
    if (txt.includes("hubungi pelapor")) {
      e.preventDefault();
      showToast("Menyiapkan saluran kontak warga pelapor (WhatsApp/Portal).", "info");
      return;
    }
    if (txt.includes("buat catatan admin")) {
      e.preventDefault();
      showToast("Catatan internal pengurus RW siap ditambahkan di detail tiket.", "info");
      return;
    }
    if (txt.includes("notifications")) {
      e.preventDefault();
      if (rolePrefix === "mem") {
        openSatgasNotifCenter();
      } else if (rolePrefix === "adm") {
        openAdminNotifCenter();
      } else {
        showToast("Anda memiliki notifikasi pembaruan laporan & tugas terbaru.", "info");
      }
      return;
    }
  }, true);

  // Initialize tabs
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupTabs);
  } else {
    setupTabs();
  }

  // Floating Prototype Switcher (collapsible, bottom-right)
  const navRoot = document.createElement("div");
  navRoot.id = "rw-prototype-switcher";
  navRoot.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9999;font-family:Poppins,sans-serif;";

  const currentMeta = SCREENS.find((s) => s.id === currentFile) || SCREENS[0];
  const groups = ["Public", "Warga", "Satgas", "Admin RW"];

  const panelHtml = groups
    .map((g) => {
      const items = SCREENS.filter((s) => s.group === g)
        .map((s) => {
          const active = s.id === currentFile;
          return `<button data-rw-go="${s.id}" style="display:block;width:100%;text-align:left;padding:6px 10px;border-radius:8px;font-size:12px;border:none;cursor:pointer;margin-bottom:2px;background:${
            active ? "#243472" : "transparent"
          };color:${active ? "#FFFFFF" : "#162048"};font-weight:${active ? "600" : "400"};">${s.label}</button>`;
        })
        .join("");
      return `<div style="margin-bottom:8px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#7A86A3;padding:4px 10px;">${g}</div>${items}</div>`;
    })
    .join("");

  navRoot.innerHTML = `
    <div id="rw-proto-panel" style="display:none;width:280px;max-height:70vh;overflow-y:auto;background:#FFFFFF;border:1px solid #D8E0EE;border-radius:16px;box-shadow:0 16px 40px rgba(22,32,72,0.18);padding:12px;margin-bottom:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 6px 10px;border-bottom:1px solid #D8E0EE;margin-bottom:8px;">
        <span style="font-size:12px;font-weight:700;color:#243472;">Ruang Warga • 26 Screens</span>
        <button id="rw-proto-close" style="border:none;background:#EDF1F7;color:#162048;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;">Tutup</button>
      </div>
      ${panelHtml}
    </div>
    <button id="rw-proto-toggle" style="display:inline-flex;align-items:center;gap:8px;background:#243472;color:#FFFFFF;border:2px solid #57BF94;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:600;box-shadow:0 8px 24px rgba(36,52,114,0.28);cursor:pointer;">
      <span style="width:8px;height:8px;border-radius:50%;background:#57BF94;display:inline-block;"></span>
      <span>${currentMeta.label}</span>
      <span style="opacity:0.75;font-size:11px;">▾</span>
    </button>
  `;

  document.body.appendChild(navRoot);

  const panel = document.getElementById("rw-proto-panel");
  const toggle = document.getElementById("rw-proto-toggle");
  const closeBtn = document.getElementById("rw-proto-close");

  toggle.addEventListener("click", function () {
    panel.style.display = panel.style.display === "none" ? "block" : "none";
  });
  closeBtn.addEventListener("click", function () {
    panel.style.display = "none";
  });
  panel.addEventListener("click", function (e) {
    const b = e.target.closest("[data-rw-go]");
    if (b) go(b.getAttribute("data-rw-go"));
  });
})();
