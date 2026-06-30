import { saveData, getData } from '../storage.js';

export function renderTargetMingguan() {
    return `
        <div class="card" style="padding: 15px;">
            <div id="tanggal-hari-ini" style="text-align:center; color:#D4AF37; font-size:16px; margin-bottom:15px; font-weight:700; background:#0A192F; padding:8px; border-radius:6px;">
                </div>

            <div class="table-container">
                <table class="lux-table">
                    <thead>
                        <tr>
                            <th rowspan="2">HARI</th>
                            <th colspan="2">NO RESORT</th>
                            <th rowspan="2">JUMLAH</th>
                        </tr>
                        <tr>
                            <th>RESORT 01</th>
                            <th>RESORT 02</th>
                        </tr>
                    </thead>
                    <tbody id="tabel-body">
                        </tbody>
                    <tfoot>
                        <tr>
                            <th>JUMLAH</th>
                            <th id="total-r1">0</th>
                            <th id="total-r2">0</th>
                            <th id="total-semua">0</th>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <div class="grand-total-box">
                <span>TOTAL SISA TARGET / BULAN INI :</span>
                <strong id="grand-total-bulan">0</strong>
            </div>
            
            <p style="text-align:center; font-size:10px; color:#aaa; margin-top:10px;">
                *Total bulanan dihitung otomatis berdasarkan <b>SISA HARI</b> tersebut di bulan berjalan.
            </p>

            <button id="btn-simpan-mingguan" style="background: linear-gradient(135deg, #0A192F 0%, #112240 100%); color: #D4AF37; border: none; padding: 12px; width: 100%; border-radius: 8px; font-weight: bold; font-family: 'Poppins', sans-serif; font-size: 14px; margin-top: 15px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: all 0.3s ease;">
                💾 SIMPAN DATA
            </button>
        </div>
    `;
}

// Tambahkan "async" karena kita akan memuat data dari database lokal
export async function initTargetMingguan() {
    const dateEl = document.getElementById('tanggal-hari-ini');
    const now = new Date();
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    dateEl.innerText = now.toLocaleDateString('id-ID', options);

    const daftarHari = [
        { id: 'senin', nama: 'SENIN', indexHari: 1 },
        { id: 'selasa', nama: 'SELASA', indexHari: 2 },
        { id: 'rabu', nama: 'RABU', indexHari: 3 },
        { id: 'kamis', nama: 'KAMIS', indexHari: 4 },
        { id: 'jumat', nama: 'JUMAT', indexHari: 5 },
        { id: 'sabtu', nama: 'SABTU', indexHari: 6 }
    ];

    const tbody = document.getElementById('tabel-body');
    daftarHari.forEach(hari => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${hari.nama}</td>
            <td><input type="text" inputmode="numeric" id="r1-${hari.id}" placeholder="0"></td>
            <td><input type="text" inputmode="numeric" id="r2-${hari.id}" placeholder="0"></td>
            <td id="sum-${hari.id}" style="font-weight:bold; color:#D4AF37;">0</td>
        `;
        tbody.appendChild(tr);
    });

    // MEMUAT DATA YANG TERSIMPAN SEBELUMNYA
    const savedData = await getData('dataTargetMingguan');
    if (savedData) {
        daftarHari.forEach(hari => {
            if (savedData[`r1-${hari.id}`]) {
                document.getElementById(`r1-${hari.id}`).value = savedData[`r1-${hari.id}`];
            }
            if (savedData[`r2-${hari.id}`]) {
                document.getElementById(`r2-${hari.id}`).value = savedData[`r2-${hari.id}`];
            }
        });
    }

    function hitungSisaHariDiBulan(tahun, bulan, tanggalMulai, indexHari) {
        let d = new Date(tahun, bulan, tanggalMulai);
        let jumlah = 0;
        while (d.getMonth() === bulan) {
            if (d.getDay() === indexHari) jumlah++;
            d.setDate(d.getDate() + 1);
        }
        return jumlah;
    }

    const tahunIni = now.getFullYear();
    const bulanIni = now.getMonth(); 
    const tanggalHariIni = now.getDate();

    function formatRibuan(angka) {
        return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function bersihkanTitik(stringAngka) {
        return stringAngka.replace(/\./g, '');
    }

    function kalkulasiTotal() {
        let totalR1 = 0;
        let totalR2 = 0;
        let grandTotalBulanan = 0;

        daftarHari.forEach(hari => {
            const strR1 = bersihkanTitik(document.getElementById(`r1-${hari.id}`).value);
            const strR2 = bersihkanTitik(document.getElementById(`r2-${hari.id}`).value);

            const valR1 = parseFloat(strR1) || 0;
            const valR2 = parseFloat(strR2) || 0;

            const jumlahBaris = valR1 + valR2;
            document.getElementById(`sum-${hari.id}`).innerText = formatRibuan(jumlahBaris);

            totalR1 += valR1;
            totalR2 += valR2;

            const jumlahSisaHari = hitungSisaHariDiBulan(tahunIni, bulanIni, tanggalHariIni, hari.indexHari);
            grandTotalBulanan += (jumlahBaris * jumlahSisaHari);
        });

        document.getElementById('total-r1').innerText = formatRibuan(totalR1);
        document.getElementById('total-r2').innerText = formatRibuan(totalR2);
        document.getElementById('total-semua').innerText = formatRibuan(totalR1 + totalR2);
        document.getElementById('grand-total-bulan').innerText = formatRibuan(grandTotalBulanan);
    }

    const semuaInput = document.querySelectorAll('.lux-table input');
    semuaInput.forEach(input => {
        input.addEventListener('input', function(e) {
            const nilaiBersih = e.target.value.replace(/[^0-9]/g, '');
            if(nilaiBersih !== "") {
                e.target.value = formatRibuan(nilaiBersih);
            } else {
                e.target.value = "";
            }
            kalkulasiTotal();
        });
    });

    // FUNGSI UNTUK TOMBOL SIMPAN
    document.getElementById('btn-simpan-mingguan').addEventListener('click', async () => {
        const dataToSave = {};
        
        // Kumpulkan semua angka yang ada di input
        daftarHari.forEach(hari => {
            dataToSave[`r1-${hari.id}`] = document.getElementById(`r1-${hari.id}`).value;
            dataToSave[`r2-${hari.id}`] = document.getElementById(`r2-${hari.id}`).value;
        });

        try {
            // Simpan ke database lokal
            await saveData('dataTargetMingguan', dataToSave);
            
            // Efek visual tombol sukses disimpan
            const btn = document.getElementById('btn-simpan-mingguan');
            const originalText = btn.innerHTML;
            btn.innerHTML = '✅ TERSIMPAN AMAN!';
            btn.style.background = '#28a745'; // Warna hijau sukses
            btn.style.color = '#fff';
            
            // Kembalikan wujud tombol seperti semula setelah 2 detik
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = 'linear-gradient(135deg, #0A192F 0%, #112240 100%)';
                btn.style.color = '#D4AF37';
            }, 2000);
            
        } catch (error) {
            alert("Maaf, terjadi kesalahan saat menyimpan data.");
        }
    });

    // Jalankan kalkulasi pertama kali untuk menampilkan data yang baru dimuat
    kalkulasiTotal();
}
