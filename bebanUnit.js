import { saveData, getData } from '../storage.js';

export function renderBebanUnit() {
    return `
        <div class="card" style="padding: 15px;">
            <div id="tanggal-beban-unit" style="text-align:center; color:#D4AF37; font-size:16px; margin-bottom:15px; font-weight:700; background:#0A192F; padding:8px; border-radius:6px;">
                </div>

            <div class="table-container">
                <table class="lux-table">
                    <thead>
                        <tr>
                            <th colspan="2" style="font-size: 14px; letter-spacing: 1px; padding: 12px;">BEBAN UNIT</th>
                        </tr>
                    </thead>
                    <tbody id="tabel-beban-body">
                        </tbody>
                    <tfoot>
                        <tr>
                            <th style="font-size: 14px;">JUMLAH</th>
                            <th id="total-beban" style="font-size: 16px; color: #0A192F;">0</th>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <p style="text-align:center; font-size:10px; color:#aaa; margin-top:10px;">
                *Setoran Pusat ditarik otomatis dari <b>Target Unit</b> dengan penambahan 17,5%.
            </p>

            <button id="btn-simpan-beban" style="background: linear-gradient(135deg, #0A192F 0%, #112240 100%); color: #D4AF37; border: none; padding: 12px; width: 100%; border-radius: 8px; font-weight: bold; font-family: 'Poppins', sans-serif; font-size: 14px; margin-top: 15px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: all 0.3s ease;">
                💾 SIMPAN DATA
            </button>
        </div>
    `;
}

// Fungsi Logika & Database
export async function initBebanUnit() {
    // 1. Tampilkan Tanggal Hari Ini
    const dateEl = document.getElementById('tanggal-beban-unit');
    const now = new Date();
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    dateEl.innerText = now.toLocaleDateString('id-ID', options);

    function formatRibuan(angka) {
        return Math.floor(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function bersihkanTitik(stringAngka) {
        if(!stringAngka) return '0';
        return stringAngka.replace(/\./g, '');
    }

    // ====================================================================
    // 2. MENGAMBIL DATA SETORAN DARI TARGET UNIT LALU DIHITUNG OTOMATIS
    // ====================================================================
    const targetUnitData = await getData('dataTargetUnit');
    let nilaiSetoran = 0;
    
    // Pastikan data Target Unit sudah pernah disimpan sebelumnya
    if (targetUnitData && targetUnitData['unit-setoran']) {
        nilaiSetoran = parseFloat(bersihkanTitik(targetUnitData['unit-setoran'])) || 0;
    }

    // RUMUS SETORAN PUSAT YANG BARU (Setoran + 17.5%)
    // Secara matematika dikali 1.175
    const pengali = 1.175; 
    const nilaiSetoranPusat = nilaiSetoran * pengali;

    // 3. Data Baris Tabel
    const dataRows = [
        // Setoran pusat diatur menjadi readonly (hanya baca) agar tidak terhapus ketikan manual
        { id: 'setoran-pusat', label: 'SETORAN PUSAT', readonly: true, defaultVal: formatRibuan(nilaiSetoranPusat) },
        { id: 'partisipasi', label: 'PARTISIPASI', readonly: false, defaultVal: '' },
        { id: 'gaji', label: 'GAJI', readonly: false, defaultVal: '' },
        { id: 'kontrak-rumah', label: 'KONTRAK RUMAH', readonly: false, defaultVal: '' },
        { id: 'akomodasi', label: 'AKOMODASI', readonly: false, defaultVal: '' },
        { id: 'transport', label: 'TRANSPORT', readonly: false, defaultVal: '' },
        { id: 'prestasi', label: 'PRESTASI', readonly: false, defaultVal: '' }
    ];

    // 4. Render Baris ke dalam Tabel HTML
    const tbody = document.getElementById('tabel-beban-body');
    dataRows.forEach(row => {
        const tr = document.createElement('tr');
        
        let inputHtml = '';
        if (row.readonly) {
            inputHtml = `<input type="text" id="beban-${row.id}" value="${row.defaultVal}" readonly style="text-align: center; font-size: 14px; width: 100%; border: none; background: transparent; color: #0A192F; font-weight: 700; outline: none;">`;
        } else {
            inputHtml = `<input type="text" inputmode="numeric" id="beban-${row.id}" placeholder="0" style="text-align: center; font-size: 14px; width: 100%; border: none; background: transparent; color: #0A192F; font-weight: 600; outline: none;">`;
        }

        tr.innerHTML = `
            <td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 12px;">${row.label}</td>
            <td style="width: 55%;">
                ${inputHtml}
            </td>
        `;
        tbody.appendChild(tr);
    });

    // 5. Fungsi Menghitung Total Beban
    function kalkulasiTotalBeban() {
        let total = 0;
        dataRows.forEach(row => {
            const strNilai = bersihkanTitik(document.getElementById(`beban-${row.id}`).value);
            const nilai = parseFloat(strNilai) || 0;
            total += nilai;
        });
        document.getElementById('total-beban').innerText = formatRibuan(total);
    }

    // 6. Pasang Event Listener HANYA ke Input yang bisa diketik (bukan readonly)
    const semuaInput = document.querySelectorAll('#tabel-beban-body input:not([readonly])');
    semuaInput.forEach(input => {
        input.addEventListener('input', function(e) {
            const nilaiBersih = e.target.value.replace(/[^0-9]/g, '');
            if(nilaiBersih !== "") {
                e.target.value = formatRibuan(nilaiBersih);
            } else {
                e.target.value = "";
            }
            // Langsung hitung ulang JUMLAH total
            kalkulasiTotalBeban();
        });
    });

    // 7. Muat Data Tersimpan
    const savedData = await getData('dataBebanUnit');
    if (savedData) {
        dataRows.forEach(row => {
            // Nilai setoran pusat TIDAK dimuat dari data lama agar selalu mengikuti rumus Target Unit terbaru
            if (!row.readonly && savedData[`beban-${row.id}`]) {
                document.getElementById(`beban-${row.id}`).value = savedData[`beban-${row.id}`];
            }
        });
    }
    
    // Lakukan kalkulasi setelah semua dimuat
    kalkulasiTotalBeban();

    // 8. Logika Tombol Simpan
    document.getElementById('btn-simpan-beban').addEventListener('click', async () => {
        const dataToSave = {};
        
        dataRows.forEach(row => {
            dataToSave[`beban-${row.id}`] = document.getElementById(`beban-${row.id}`).value;
        });

        try {
            await saveData('dataBebanUnit', dataToSave);
            
            const btn = document.getElementById('btn-simpan-beban');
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
