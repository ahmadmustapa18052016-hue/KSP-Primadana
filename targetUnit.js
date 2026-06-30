import { saveData, getData } from '../storage.js';

export function renderTargetUnit() {
    return `
        <div class="card" style="padding: 15px;">
            <!-- Tanggal -->
            <div id="tanggal-target-unit" style="text-align:center; color:#D4AF37; font-size:16px; margin-bottom:15px; font-weight:700; background:#0A192F; padding:8px; border-radius:6px;">
                <!-- Tanggal Otomatis Muncul Di Sini -->
            </div>

            <!-- Tabel Utama -->
            <div class="table-container">
                <table class="lux-table">
                    <thead>
                        <tr>
                            <th colspan="2" style="font-size: 14px; letter-spacing: 1px; padding: 12px;">TARGET UNIT</th>
                        </tr>
                    </thead>
                    <tbody id="tabel-unit-body">
                        <!-- Baris di-generate oleh JS -->
                    </tbody>
                </table>
            </div>

            <!-- Kolom Ekstra (Bawah) -->
            <div style="margin-top: 15px; display: flex; flex-direction: column; gap: 10px;">
                <div style="background: #f8f9fa; border-radius: 8px; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid #0A192F; border-bottom: 1px solid #eaeaea;">
                    <label style="font-weight: 700; color: #0A192F; font-size: 12px;">DROP SEKARANG</label>
                    <input type="text" id="drop-sekarang" inputmode="numeric" placeholder="0" style="width: 45%; border: none; border-bottom: 2px solid #D4AF37; background: transparent; text-align: center; font-weight: 700; color: #0A192F; font-size: 14px; outline: none; font-family: 'Poppins', sans-serif;">
                </div>
                
                <div style="background: #f8f9fa; border-radius: 8px; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid #D4AF37; border-bottom: 1px solid #eaeaea;">
                    <label style="font-weight: 700; color: #D4AF37; font-size: 12px;">SISA DROP</label>
                    <!-- Kolom ini sekarang "readonly" (otomatis diisi oleh sistem) -->
                    <input type="text" id="sisa-drop" readonly placeholder="0" style="width: 45%; border: none; border-bottom: 2px solid #0A192F; background: transparent; text-align: center; font-weight: 700; color: #0A192F; font-size: 14px; outline: none; font-family: 'Poppins', sans-serif;">
                </div>
            </div>

            <!-- Tombol Simpan -->
            <button id="btn-simpan-unit" style="background: linear-gradient(135deg, #0A192F 0%, #112240 100%); color: #D4AF37; border: none; padding: 12px; width: 100%; border-radius: 8px; font-weight: bold; font-family: 'Poppins', sans-serif; font-size: 14px; margin-top: 20px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: all 0.3s ease;">
                💾 SIMPAN DATA
            </button>
        </div>
    `;
}

// Fungsi Logika & Database
export async function initTargetUnit() {
    // 1. Tampilkan Tanggal Hari Ini
    const dateEl = document.getElementById('tanggal-target-unit');
    const now = new Date();
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    dateEl.innerText = now.toLocaleDateString('id-ID', options);

    // 2. Data Baris Tabel
    const dataRows = [
        { id: 'drop', label: 'DROP' },
        { id: 'setoran', label: 'SETORAN' },
        { id: 'target', label: 'TARGET' },
        { id: 'persentase', label: 'PERSENTASE (%)' },
        { id: 'anggota-lancar', label: 'ANGGOTA LANCAR' },
        { id: 'macet-masuk', label: 'MACET MASUK' },
        { id: 'kontrak-rumah', label: 'KONTRAK RUMAH' }
    ];

    // 3. Render Baris ke dalam Tabel HTML
    const tbody = document.getElementById('tabel-unit-body');
    dataRows.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 12px;">${row.label}</td>
            <td style="width: 50%;">
                <input type="text" inputmode="numeric" id="unit-${row.id}" placeholder="0" style="text-align: center;">
            </td>
        `;
        tbody.appendChild(tr);
    });

    // 4. Fungsi Format Titik dan Kalkulasi Sisa Drop
    function formatRibuan(angka) {
        return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function bersihkanTitik(stringAngka) {
        if(!stringAngka) return '0';
        return stringAngka.replace(/\./g, '');
    }

    // RUMUS: Sisa Drop = Drop - Drop Sekarang
    function kalkulasiSisaDrop() {
        const valDrop = parseFloat(bersihkanTitik(document.getElementById('unit-drop').value)) || 0;
        const valDropSekarang = parseFloat(bersihkanTitik(document.getElementById('drop-sekarang').value)) || 0;
        
        const sisaDrop = valDrop - valDropSekarang;
        
        // Tampilkan hasil di kolom Sisa Drop
        document.getElementById('sisa-drop').value = formatRibuan(sisaDrop);
    }

    // 5. Pasang Pendeteksi Ketikan ke Semua Input
    const semuaInput = document.querySelectorAll('#tabel-unit-body input, #drop-sekarang');
    semuaInput.forEach(input => {
        input.addEventListener('input', function(e) {
            const nilaiBersih = e.target.value.replace(/[^0-9]/g, '');
            if(nilaiBersih !== "") {
                e.target.value = formatRibuan(nilaiBersih);
            } else {
                e.target.value = "";
            }
            // Tiap kali ngetik, hitung ulang sisa drop!
            kalkulasiSisaDrop();
        });
    });

    // 6. Muat Data Tersimpan (Jika Ada)
    const savedData = await getData('dataTargetUnit');
    if (savedData) {
        dataRows.forEach(row => {
            if (savedData[`unit-${row.id}`]) {
                document.getElementById(`unit-${row.id}`).value = savedData[`unit-${row.id}`];
            }
        });
        if (savedData['drop-sekarang']) document.getElementById('drop-sekarang').value = savedData['drop-sekarang'];
        
        // Eksekusi rumus untuk menampilkan sisa drop dari data yang baru dimuat
        kalkulasiSisaDrop();
    }

    // 7. Logika Tombol Simpan
    document.getElementById('btn-simpan-unit').addEventListener('click', async () => {
        const dataToSave = {};
        
        // Kumpulkan data dari tabel
        dataRows.forEach(row => {
            dataToSave[`unit-${row.id}`] = document.getElementById(`unit-${row.id}`).value;
        });
        // Kumpulkan data kotak bawah
        dataToSave['drop-sekarang'] = document.getElementById('drop-sekarang').value;
        // Kita juga simpan Sisa Drop untuk backup, walau nanti terisi otomatis
        dataToSave['sisa-drop'] = document.getElementById('sisa-drop').value;

        try {
            await saveData('dataTargetUnit', dataToSave);
            
            // Animasi Sukses
            const btn = document.getElementById('btn-simpan-unit');
            const originalText = btn.innerHTML;
            btn.innerHTML = '✅ TERSIMPAN AMAN!';
            btn.style.background = '#28a745';
            btn.style.color = '#fff';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = 'linear-gradient(135deg, #0A192F 0%, #112240 100%)';
                btn.style.color = '#D4AF37';
            }, 2000);
            
        } catch (error) {
            alert("Maaf, terjadi kesalahan saat menyimpan data.");
        }
    });
}
