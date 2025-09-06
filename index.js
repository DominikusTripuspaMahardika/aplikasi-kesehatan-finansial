document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("aplikasi-keuangan-form");
    const tableBody = document.getElementById("aplikasi-keuangan-body");
    const toast = document.getElementById("aplikasi-keuangan-toast");

    let data = JSON.parse(localStorage.getItem("aplikasiKeuanganData")) || [];

    const formatRupiah = (angka) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
        }).format(angka);

    const simpanData = () =>
        localStorage.setItem("aplikasiKeuanganData", JSON.stringify(data));

    const hitungSisa = (p, t, b, r, pl, o, k, pb, l) =>
        p - (t + b + r + pl + o + k + pb + l);

    const showToast = (msg, type = "") => {
        // Tambahkan ikon sesuai type
        let icon = "";
        if (type === "warning")
            icon = `<i class="fa-solid fa-triangle-exclamation"></i> `;
        if (type === "success") icon = `<i class="fa-solid fa-circle-check"></i> `;
        if (type === "delete") icon = `<i class="fa-solid fa-trash"></i> `;
        if (type === "save") icon = `<i class="fa-solid fa-floppy-disk"></i> `;
        if (type === "edit") icon = `<i class="fa-solid fa-pen-to-square"></i> `;

        toast.innerHTML = icon + msg;
        toast.className = "aplikasi-keuangan-toast"; // reset
        if (type) toast.classList.add(type);
        toast.classList.add("show");

        setTimeout(() => toast.classList.remove("show"), 2500);
    };

    let currentPage = 1;
    const rowsPerPage = 5;

    const renderPagination = () => {
        const paginationContainer = document.getElementById(
            "aplikasi-keuangan-pagination"
        );
        paginationContainer.innerHTML = "";

        const totalPages = Math.ceil(data.length / rowsPerPage);
        if (totalPages <= 1) return;

        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement("button");
            btn.textContent = i;
            btn.className = "aplikasi-keuangan-page-btn";
            if (i === currentPage) btn.classList.add("active");

            btn.addEventListener("click", () => {
                currentPage = i;
                renderData();
            });

            paginationContainer.appendChild(btn);
        }
    };

    const renderData = () => {
        tableBody.innerHTML = "";
        const table = document.querySelector(".aplikasi-keuangan-tabel");

        const oldTfoot = table.querySelector("tfoot");
        if (oldTfoot) oldTfoot.remove();

        if (data.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="35" style="color:#666; text-align:center;">Belum ada data</td></tr>`;
            return;
        }

        let totalTabungan = 0;
        let totalPengeluaran = 0;

        data.forEach((item) => {
            totalTabungan += item.tabungan;

            totalPengeluaran +=
                // Transportasi
                item.bensin +
                item.perbaikanKendaraan +
                // Tembakau
                item.rokok1 +
                item.rokok2 +
                item.rokok3 +
                item.rokok4 +
                // Teknologi & Gadget
                item.perbaikanPonsel +
                item.perbaikanLaptop +
                item.ponselBaru +
                item.laptopBaru +
                item.aksesoriPonsel +
                item.aksesoriLaptop +
                // Perawatan Diri
                item.skincare +
                item.salon +
                item.barbershop +
                // Rumah Tangga
                item.ortuSaya +
                item.ortuPasangan +
                item.kebutuhanAnak +
                item.kebutuhanPasangan +
                item.kebutuhanPendidikan +
                item.kebutuhanPerbelanjaan +
                item.kebutuhanHiburan +
                item.kebutuhanKesehatan +
                item.danaDarurat +
                item.danaPersembahan +
                // Pembayaran Rutin
                item.cicilan +
                item.hutang +
                item.asuransi +
                item.pajak;
        });

        let totalPemasukan = data.reduce((sum, item) => sum + item.pemasukan, 0);
        let saldoAkhir = totalPemasukan - (totalTabungan + totalPengeluaran);

        // Fungsi animasi angka naik
        const animateCount = (id, value) => {
            const el = document.getElementById(id);
            if (!el) return;
            let start = 0;
            const duration = 800; // ms
            const step = Math.ceil(value / (duration / 16));
            const timer = setInterval(() => {
                start += step;
                if (start >= value) {
                    start = value;
                    clearInterval(timer);
                }
                el.textContent = formatRupiah(start);
            }, 16);
        };

        // Update dashboard
        animateCount("dashboard-total-pemasukan", totalPemasukan);
        animateCount("dashboard-total-tabungan", totalTabungan);
        animateCount("dashboard-total-pengeluaran", totalPengeluaran);
        animateCount("dashboard-saldo-akhir", saldoAkhir);

        const start = (currentPage - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const visibleData = data.slice(start, end);

        visibleData.forEach((item, i) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
        <td>${item.tanggal} ${item.waktu}</td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.pemasukan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.tabungan
            )}</span></td>
        
        <!-- Transportasi -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.bensin
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.perbaikanKendaraan
            )}</span></td>
        
        <!-- Tembakau -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.rokok1
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.rokok2
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.rokok3
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.rokok4
            )}</span></td>
        
        <!-- Teknologi & Gadget -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.perbaikanPonsel
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.perbaikanLaptop
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.ponselBaru
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.laptopBaru
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.aksesoriPonsel
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.aksesoriLaptop
            )}</span></td>
        
        <!-- Perawatan Diri -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.skincare
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.salon
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.barbershop
            )}</span></td>
        
        <!-- Rumah Tangga -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.ortuSaya
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.ortuPasangan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.kebutuhanAnak
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.kebutuhanPasangan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.kebutuhanPendidikan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.kebutuhanPerbelanjaan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.kebutuhanHiburan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.kebutuhanKesehatan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.danaDarurat
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.danaPersembahan
            )}</span></td>

        <!-- Pembayaran Rutin -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.cicilan
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.hutang
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.asuransi
            )}</span></td>
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.pajak
            )}</span></td>

        <!-- Sisahnya -->
        <td><span class="aplikasi-keuangan-blur">${formatRupiah(
                item.sisahnya
            )}</span></td>

        <td><span class="aplikasi-keuangan-blur">${item.catatan || ''}</span></td>

        <!-- Aksi -->
        <td>
            <button class="aplikasi-keuangan-edit" data-index="${start + i
                }"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="aplikasi-keuangan-delete" data-index="${start + i
                }"><i class="fa-solid fa-trash"></i></button>
        </td>
    `;

            // Menambahkan interaksi blur untuk angka
            tr.querySelectorAll(".aplikasi-keuangan-blur").forEach((el) => {
                el.addEventListener("click", () =>
                    el.classList.toggle("aplikasi-keuangan-unblur")
                );
            });

            // Menambahkan baris ke dalam tabel
            tableBody.appendChild(tr);
        });

        // Menambahkan footer dengan total tabungan dan pengeluaran
        const tfoot = document.createElement("tfoot");
        tfoot.innerHTML = `
    <tr style="background:#f9fafb; font-weight:bold;">
        <!-- Pertumbuhan Keuangan di kiri -->
        <td colspan="18" style="text-align:left;">
            <span class="indikator-bulat indikator-hijau"></span>
            Pertumbuhan Keuangan: ${formatRupiah(totalTabungan)}
        </td>
        <!-- Total Pengeluaran di kanan -->
        <td colspan="18" style="text-align:right;">
            <span class="indikator-bulat indikator-merah"></span>
            Total Pengeluaran: ${formatRupiah(totalPengeluaran)}
        </td>
    </tr>
`;
        table.appendChild(tfoot);

        // Render pagination
        renderPagination();
    };

    // Tambah data
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Ambil nilai input
        const tanggal = document.getElementById("aplikasi-keuangan-tanggal").value;
        const pemasukan =
            +document.getElementById("aplikasi-keuangan-pemasukan").value || 0;
        const tabungan =
            +document.getElementById("aplikasi-keuangan-tabungan").value || 0;
        const bensin =
            +document.getElementById("aplikasi-keuangan-bensin").value || 0;
        const perbaikanKendaraan =
            +document.getElementById("aplikasi-keuangan-perbaikan-kendaraan").value ||
            0;
        const rokok1 =
            +document.getElementById("aplikasi-keuangan-rokok-1").value || 0;
        const rokok2 =
            +document.getElementById("aplikasi-keuangan-rokok-2").value || 0;
        const rokok3 =
            +document.getElementById("aplikasi-keuangan-rokok-3").value || 0;
        const rokok4 =
            +document.getElementById("aplikasi-keuangan-rokok-4").value || 0;
        const perbaikanPonsel =
            +document.getElementById("aplikasi-keuangan-perbaikan-ponsel").value || 0;
        const perbaikanLaptop =
            +document.getElementById("aplikasi-keuangan-perbaikan-laptop").value || 0;
        const ponselBaru =
            +document.getElementById("aplikasi-keuangan-ponsel-baru").value || 0;
        const laptopBaru =
            +document.getElementById("aplikasi-keuangan-laptop-baru").value || 0;
        const aksesoriPonsel =
            +document.getElementById("aplikasi-keuangan-aksesori-ponsel").value || 0;
        const aksesoriLaptop =
            +document.getElementById("aplikasi-keuangan-aksesori-laptop").value || 0;
        const skincare =
            +document.getElementById("aplikasi-keuangan-skincare").value || 0;
        const salon =
            +document.getElementById("aplikasi-keuangan-salon").value || 0;
        const barbershop =
            +document.getElementById("aplikasi-keuangan-barbershop").value || 0;
        const ortuSaya =
            +document.getElementById("aplikasi-keuangan-ortu-saya").value || 0;
        const ortuPasangan =
            +document.getElementById("aplikasi-keuangan-ortu-pasangan").value || 0;
        const kebutuhanAnak =
            +document.getElementById("aplikasi-keuangan-kebutuhan-anak").value || 0;
        const kebutuhanPasangan =
            +document.getElementById("aplikasi-keuangan-kebutuhan-pasangan").value ||
            0;
        const kebutuhanPendidikan =
            +document.getElementById("aplikasi-keuangan-kebutuhan-pendidikan")
                .value || 0;
        const kebutuhanPerbelanjaan =
            +document.getElementById("aplikasi-keuangan-kebutuhan-perbelanjaan")
                .value || 0;
        const kebutuhanHiburan =
            +document.getElementById("aplikasi-keuangan-kebutuhan-hiburan").value ||
            0;
        const kebutuhanKesehatan =
            +document.getElementById("aplikasi-keuangan-kebutuhan-kesehatan").value ||
            0;
        const danaDarurat =
            +document.getElementById("aplikasi-keuangan-dana-darurat").value || 0;
        const danaPersembahan =
            +document.getElementById("aplikasi-keuangan-dana-persembahan").value || 0;
        const cicilan =
            +document.getElementById("aplikasi-keuangan-cicilan").value || 0;
        const hutang =
            +document.getElementById("aplikasi-keuangan-hutang").value || 0;
        const asuransi =
            +document.getElementById("aplikasi-keuangan-asuransi").value || 0;
        const pajak =
            +document.getElementById("aplikasi-keuangan-pajak").value || 0;
        const catatan = document.getElementById("aplikasi-keuangan-catatan").value;

        // Hitung sisa
        const sisahnya = hitungSisa(
            pemasukan,
            tabungan,
            bensin,
            perbaikanKendaraan,
            rokok1,
            rokok2,
            rokok3,
            rokok4,
            perbaikanPonsel,
            perbaikanLaptop,
            ponselBaru,
            laptopBaru,
            aksesoriPonsel,
            aksesoriLaptop,
            skincare,
            salon,
            barbershop,
            ortuSaya,
            ortuPasangan,
            kebutuhanAnak,
            kebutuhanPasangan,
            kebutuhanPendidikan,
            kebutuhanPerbelanjaan,
            kebutuhanHiburan,
            kebutuhanKesehatan,
            danaDarurat,
            danaPersembahan,
            cicilan,
            hutang,
            asuransi,
            pajak,
            catatan,
        );

        const waktu = new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
        });

        // Buat item baru dan simpan data
        const newItem = {
            tanggal,
            waktu,
            pemasukan,
            tabungan,
            bensin,
            perbaikanKendaraan,
            rokok1,
            rokok2,
            rokok3,
            rokok4,
            perbaikanPonsel,
            perbaikanLaptop,
            ponselBaru,
            laptopBaru,
            aksesoriPonsel,
            aksesoriLaptop,
            skincare,
            salon,
            barbershop,
            ortuSaya,
            ortuPasangan,
            kebutuhanAnak,
            kebutuhanPasangan,
            kebutuhanPendidikan,
            kebutuhanPerbelanjaan,
            kebutuhanHiburan,
            kebutuhanKesehatan,
            danaDarurat,
            danaPersembahan,
            cicilan,
            hutang,
            asuransi,
            pajak,
            sisahnya,
            catatan,
        };

        data.push(newItem);
        simpanData();
        renderData();
        renderTarget(); // Update progress target setelah transaksi baru
        showToast("Transaksi berhasil ditambahkan", "save");
        form.reset();

        // === Notifikasi Cerdas: pengeluaran lebih besar dari pemasukan ===
        const totalPengeluaran =
            bensin +
            perbaikanKendaraan +
            rokok1 +
            rokok2 +
            rokok3 +
            rokok4 +
            perbaikanPonsel +
            perbaikanLaptop +
            ponselBaru +
            laptopBaru +
            aksesoriPonsel +
            aksesoriLaptop +
            skincare +
            salon +
            barbershop +
            ortuSaya +
            ortuPasangan +
            kebutuhanAnak +
            kebutuhanPasangan +
            kebutuhanPendidikan +
            kebutuhanPerbelanjaan +
            kebutuhanHiburan +
            kebutuhanKesehatan +
            danaDarurat +
            danaPersembahan +
            cicilan +
            hutang +
            asuransi +
            pajak;

        if (totalPengeluaran > pemasukan) {
            showToast("Pengeluaran lebih besar dari pemasukan!", "warning");
        }
    });

    // Edit / Delete
    tableBody.addEventListener("click", (e) => {
        if (e.target.closest(".aplikasi-keuangan-delete")) {
            const index = e.target.closest("button").dataset.index;
            data.splice(index, 1);
            simpanData();
            renderData();
            renderTarget(); // update progress target setelah transaksi baru
            showToast("Transaksi dihapus", "delete");
        }

        if (e.target.closest(".aplikasi-keuangan-edit")) {
            const index = e.target.closest("button").dataset.index;
            const item = data[index];

            // Isi form input dengan data yang akan diedit
            document.getElementById("aplikasi-keuangan-tanggal").value = item.tanggal;
            document.getElementById("aplikasi-keuangan-pemasukan").value =
                item.pemasukan;
            document.getElementById("aplikasi-keuangan-tabungan").value =
                item.tabungan;
            document.getElementById("aplikasi-keuangan-bensin").value = item.bensin;
            document.getElementById("aplikasi-keuangan-perbaikan-kendaraan").value =
                item.perbaikanKendaraan;
            document.getElementById("aplikasi-keuangan-rokok-1").value = item.rokok1;
            document.getElementById("aplikasi-keuangan-rokok-2").value = item.rokok2;
            document.getElementById("aplikasi-keuangan-rokok-3").value = item.rokok3;
            document.getElementById("aplikasi-keuangan-rokok-4").value = item.rokok4;
            document.getElementById("aplikasi-keuangan-perbaikan-ponsel").value =
                item.perbaikanPonsel;
            document.getElementById("aplikasi-keuangan-perbaikan-laptop").value =
                item.perbaikanLaptop;
            document.getElementById("aplikasi-keuangan-ponsel-baru").value =
                item.ponselBaru;
            document.getElementById("aplikasi-keuangan-laptop-baru").value =
                item.laptopBaru;
            document.getElementById("aplikasi-keuangan-aksesori-ponsel").value =
                item.aksesoriPonsel;
            document.getElementById("aplikasi-keuangan-aksesori-laptop").value =
                item.aksesoriLaptop;
            document.getElementById("aplikasi-keuangan-skincare").value =
                item.skincare;
            document.getElementById("aplikasi-keuangan-salon").value = item.salon;
            document.getElementById("aplikasi-keuangan-barbershop").value =
                item.barbershop;
            document.getElementById("aplikasi-keuangan-ortu-saya").value =
                item.ortuSaya;
            document.getElementById("aplikasi-keuangan-ortu-pasangan").value =
                item.ortuPasangan;
            document.getElementById("aplikasi-keuangan-kebutuhan-anak").value =
                item.kebutuhanAnak;
            document.getElementById("aplikasi-keuangan-kebutuhan-pasangan").value =
                item.kebutuhanPasangan;
            document.getElementById("aplikasi-keuangan-kebutuhan-pendidikan").value =
                item.kebutuhanPendidikan;
            document.getElementById(
                "aplikasi-keuangan-kebutuhan-perbelanjaan"
            ).value = item.kebutuhanPerbelanjaan;
            document.getElementById("aplikasi-keuangan-kebutuhan-hiburan").value =
                item.kebutuhanHiburan;
            document.getElementById("aplikasi-keuangan-kebutuhan-kesehatan").value =
                item.kebutuhanKesehatan;
            document.getElementById("aplikasi-keuangan-dana-darurat").value =
                item.danaDarurat;
            document.getElementById("aplikasi-keuangan-dana-persembahan").value =
                item.danaPersembahan;
            document.getElementById("aplikasi-keuangan-cicilan").value = item.cicilan;
            document.getElementById("aplikasi-keuangan-hutang").value = item.hutang;
            document.getElementById("aplikasi-keuangan-asuransi").value =
                item.asuransi;
            document.getElementById("aplikasi-keuangan-pajak").value = item.pajak;
            document.getElementById("aplikasi-keuangan-catatan").value = item.catatan;

            // Hapus data yang sedang diedit agar tidak duplikat
            data.splice(index, 1);

            // Simpan perubahan ke localStorage
            simpanData();

            // Render data setelah perubahan
            renderData();

            // Update progress target setelah transaksi baru
            renderTarget();

            // Tampilkan toast untuk edit
            showToast("Silakan edit dan simpan kembali", "edit");
        }
    });

    // ===== Target Tabungan =====
    const targetForm = document.getElementById("aplikasi-keuangan-target-form");
    const targetDisplay = document.getElementById(
        "aplikasi-keuangan-target-display"
    );
    const targetNoteEl = document.getElementById(
        "aplikasi-keuangan-target-catatan"
    );
    const targetNominalEl = document.getElementById(
        "aplikasi-keuangan-target-nominal"
    );
    const progressFill = document.getElementById(
        "aplikasi-keuangan-progress-fill"
    );
    const progressText = document.getElementById(
        "aplikasi-keuangan-progress-text"
    );

    const btnEditTarget = document.getElementById(
        "aplikasi-keuangan-target-edit"
    );
    const btnDeleteTarget = document.getElementById(
        "aplikasi-keuangan-target-delete"
    );

    let targetData =
        JSON.parse(localStorage.getItem("aplikasiKeuanganTarget")) || null;

    const simpanTarget = () => {
        localStorage.setItem(
            "aplikasi-keuangan-target",
            JSON.stringify(targetData)
        );
    };

    const muatTarget = () => {
        const savedTarget = localStorage.getItem("aplikasi-keuangan-target");
        if (savedTarget) {
            targetData = JSON.parse(savedTarget);
            renderTarget();
        }
    };

    const hapusTarget = () => {
        targetData = null;
        localStorage.removeItem("aplikasi-keuangan-target");

        // langsung sembunyikan tampilan target
        targetDisplay.classList.add("hidden");
        targetNoteEl.textContent = "";
        targetNominalEl.textContent = "";
        progressFill.style.width = "0%";
        progressText.textContent = "0%";

        showToast("Target tabungan dihapus", "delete");
    };

    const renderTarget = () => {
        if (!targetData) {
            targetDisplay.classList.add("hidden");
            return;
        }

        targetDisplay.classList.remove("hidden");
        targetNoteEl.textContent = targetData.note;
        targetNominalEl.textContent = formatRupiah(targetData.amount);

        let totalTabungan = data.reduce((sum, item) => sum + item.tabungan, 0);
        let persen = targetData.amount > 0 ? Math.min((totalTabungan / targetData.amount) * 100, 100) : 0;

        // Format persen dengan koma
        let persentaseFormatted = persen.toFixed(2).replace('.', ',');

        // Update progress bar dan teks
        progressFill.style.width = persen + "%"; // Update lebar progress bar
        progressText.textContent = persentaseFormatted + "%"; // Teks persen dengan koma

        // Menambahkan animasi smooth ke progress bar
        progressFill.style.transition = "width 0.5s ease-out";

        // Cek apakah target tercapai
        if (totalTabungan >= targetData.amount) {
            showToast(`Target tabungan "${targetData.note}" tercapai!`, "success");
        }
    };

    if (targetForm) {
        targetForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const amount = +document.getElementById("aplikasi-keuangan-target-amount")
                .value;
            const note = document.getElementById(
                "aplikasi-keuangan-target-note"
            ).value;
            if (amount <= 0) {
                showToast("Target tabungan harus lebih dari 0", "warning");
                return;
            }
            targetData = { amount, note };
            simpanTarget();
            renderTarget();
            targetForm.reset();
            showToast("Target tabungan disimpan", "save");
        });
    }

    if (btnEditTarget) {
        btnEditTarget.addEventListener("click", () => {
            if (!targetData) return;
            // isi form dengan data lama tanpa hapus
            document.getElementById("aplikasi-keuangan-target-amount").value =
                targetData.amount;
            document.getElementById("aplikasi-keuangan-target-note").value =
                targetData.note;

            // fokus ke input agar user langsung bisa edit
            document.getElementById("aplikasi-keuangan-target-amount").focus();

            showToast("Edit target lalu klik Simpan untuk memperbarui", "edit");
        });
    }

    if (btnDeleteTarget) {
        btnDeleteTarget.addEventListener("click", hapusTarget);
    }

    // Fungsi bantu: buat Date dari item
    const parseDateTime = (item) => {
        const [year, month, day] = item.tanggal.split("-").map(Number);
        const cleanTime = item.waktu.replace(/[^0-9]/g, ":");
        const parts = cleanTime.split(":").map(Number);
        const hour = parts[0] || 0;
        const minute = parts[1] || 0;
        return new Date(year, month - 1, day, hour, minute);
    };

    // Sorting toggle
    let sortAscending = true;
    const sortButton = document.getElementById("aplikasi-keuangan-sort-toggle");
    const sortIcon = document.getElementById("aplikasi-keuangan-sort-icon");

    sortButton.addEventListener("click", () => {
        if (sortAscending) {
            data.sort((a, b) => parseDateTime(a) - parseDateTime(b));
            showToast("Urutkan: Tanggal Terlama → Terbaru");
            sortIcon.classList.remove("rotate-down");
            sortIcon.classList.add("rotate-up");
        } else {
            data.sort((a, b) => parseDateTime(b) - parseDateTime(a));
            showToast("Urutkan: Tanggal Terbaru → Terlama");
            sortIcon.classList.remove("rotate-up");
            sortIcon.classList.add("rotate-down");
        }
        sortAscending = !sortAscending;
        simpanData();
        renderData();
    });

    renderData();
    muatTarget();
});

function groupByMonth(data) {
    const grouped = {};

    data.forEach((item) => {
        const monthKey = item.tanggal.slice(0, 7); // format YYYY-MM
        if (!grouped[monthKey]) {
            grouped[monthKey] = { tabungan: 0, saldo: 0 };
        }

        // hitung tabungan bulanan
        grouped[monthKey].tabungan += item.tabungan;

        // hitung saldo bulanan
        const pengeluaran =
            item.bensin +
            item.perbaikanKendaraan +
            item.rokok1 +
            item.rokok2 +
            item.rokok3 +
            item.rokok4 +
            item.perbaikanPonsel +
            item.perbaikanLaptop +
            item.ponselBaru +
            item.laptopBaru +
            item.aksesoriPonsel +
            item.aksesoriLaptop +
            item.skincare +
            item.salon +
            item.barbershop +
            item.ortuSaya +
            item.ortuPasangan +
            item.kebutuhanAnak +
            item.kebutuhanPasangan +
            item.kebutuhanPendidikan +
            item.kebutuhanPerbelanjaan +
            item.kebutuhanHiburan +
            item.kebutuhanKesehatan +
            item.danaDarurat +
            item.danaPersembahan +
            item.cicilan +
            item.hutang +
            item.asuransi +
            item.pajak;

        const saldoBulan = item.pemasukan - (item.tabungan + pengeluaran);
        grouped[monthKey].saldo += saldoBulan;
    });

    return grouped;
}

// ==== PWA Install Modal ====
let deferredPrompt;
const installModal = document.getElementById("installModal");
const installBtn = document.getElementById("installBtn");
const closeInstall = document.getElementById("closeInstall");

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installModal.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
            console.log("User accepted install");
        }
        deferredPrompt = null;
        installModal.classList.add("hidden");
    }
});

closeInstall.addEventListener("click", () => {
    installModal.classList.add("hidden");
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker
        .register("service-worker.js")
        .then(() => console.log("Service Worker Registered"));
}

// ==== Footer Year ====
const yearEl = document.getElementById("aplikasi-keuangan-year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Mendapatkan referensi tombol dan ikon panah
const scrollBtn = document.getElementById("aplikasi-keuangan-scrollBtn");
const arrowIcon = document.getElementById("aplikasi-keuangan-arrowIcon");

// Tombol panah muncul saat halaman dimuat
scrollBtn.style.display = "block"; // Tampilkan tombol saat halaman dimuat

// Variabel untuk mendeteksi arah scroll
let lastScrollTop = 0;

// Menampilkan atau menyembunyikan tombol berdasarkan posisi scroll
window.addEventListener("scroll", () => {
    let currentScroll = window.scrollY || document.documentElement.scrollTop;

    // Cek arah scroll (apakah scroll ke bawah atau ke atas)
    if (currentScroll > lastScrollTop) {
        // Jika scroll ke bawah, tampilkan panah bawah
        arrowIcon.classList.remove("fa-angle-double-up");
        arrowIcon.classList.add("fa-angle-double-down");  // Ubah ke panah bawah
    } else {
        // Jika scroll ke atas, tampilkan panah atas
        arrowIcon.classList.remove("fa-angle-double-down");
        arrowIcon.classList.add("fa-angle-double-up");  // Ubah ke panah atas
    }

    // Menyimpan posisi scroll terakhir
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Untuk scroll atas yang lebih sensitif

    // Jika scroll lebih dari 100px dari atas, tampilkan tombol
    if (window.scrollY > 100) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

// Scroll halaman ke bawah saat tombol panah bawah diklik
scrollBtn.addEventListener("click", () => {
    if (arrowIcon.classList.contains("fa-angle-double-down")) {
        window.scrollTo({
            top: document.body.scrollHeight, // Scroll ke bagian bawah halaman
            behavior: "smooth" // Animasi smooth scroll
        });
    } else {
        window.scrollTo({
            top: 0, // Scroll ke bagian atas halaman
            behavior: "smooth" // Animasi smooth scroll
        });
    }
});
