import { saveData, getData } from '../storage.js';

export function renderBerhitung() {
    return `
        <div class="card" style="padding: 15px;">
            <div id="tanggal-berhitung" style="text-align:center; color:#D4AF37; font-size:16px; margin-bottom:20px; font-weight:700; background:#0A192F; padding:8px; border-radius:6px;"></div>

            <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
                <div style="background: #f8f9fa; border-radius: 8px; padding: 10px 15px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid #0A192F; border-bottom: 1px solid #eaeaea;">
                    <label style="font-weight: 700; color: #0A192F; font-size: 11px;">TARGET MINGGUAN</label>
                    <input type="text" id="hitung-target-mingguan" readonly placeholder="0" style="width: 50%; border: none; border-bottom: 2px solid #D4AF37; background: transparent; text-align: right; font-weight: 700; color: #0A192F; font-size: 14px; outline: none;">
                </div>
                <div style="background: #f8f9fa; border-radius: 8px; padding: 10px 15px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid #0A192F; border-bottom: 1px solid #eaeaea;">
                    <label id="label-target-sisa-hari" style="font-weight: 700; color: #0A192F; font-size: 11px;">TARGET HARI KERJA</label>
                    <input type="text" id="hitung-target-sisa" readonly placeholder="0" style="width: 50%; border: none; border-bottom: 2px solid #D4AF37; background: transparent; text-align: right; font-weight: 700; color: #0A192F; font-size: 14px; outline: none;">
                </div>
            </div>

            <div class="table-container" style="margin-bottom: 20px; border-top: 3px solid #0A192F;">
                <table class="lux-table">
                    <thead>
                        <tr><th style="width: 45%; text-align: left; padding-left: 15px;">A. KETERANGAN</th><th>NILAI</th></tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 11px; display: flex; align-items: center;">
                                TARGET
                                <select id="pilihan-persen-target" style="margin-left: 8px; padding: 3px 5px; border-radius: 4px; background: #0A192F; color: #D4AF37; border: none; font-size: 11px; font-weight: bold; outline: none;">
                                    <option value="100">100%</option><option value="95">95%</option><option value="90">90%</option><option value="85">85%</option><option value="80">80%</option>
                                </select>
                            </td>
                            <td><input type="text" id="hitung-target-persen" readonly placeholder="0" style="text-align: center; font-weight: 700; color: #0A192F; border: none; background: transparent; width: 100%;"></td>
                        </tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 11px;">UANG KAS</td><td><input type="text" inputmode="numeric" id="hitung-uang-kas" class="hitung-input" placeholder="0" style="text-align: center;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 11px;">PIPILAN</td><td><input type="text" inputmode="numeric" id="hitung-pipilan" class="hitung-input" placeholder="0" style="text-align: center;"></td></tr>
                    </tbody>
                    <tfoot>
                        <tr><th style="text-align: left; padding-left: 15px; font-size: 12px;">JUMLAH A</th><th id="hitung-jumlah-a" style="font-size: 14px; color: #0A192F;">0</th></tr>
                    </tfoot>
                </table>
            </div>

            <div class="table-container" style="margin-bottom: 15px; border-top: 3px solid #D4AF37;">
                <table class="lux-table">
                    <thead><tr><th style="width: 45%; text-align: left; padding-left: 15px;">B. KETERANGAN</th><th>NILAI</th></tr></thead>
                    <tbody>
                        <tr><td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 11px;">BEBAN UNIT</td><td><input type="text" id="hitung-beban-unit" readonly placeholder="0" style="text-align: center; font-weight: 700; color: #0A192F; border: none; background: transparent; width: 100%;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-weight: 600; font-size: 11px;">DROP (-10%)</td><td><input type="text" id="hitung-drop-10" readonly placeholder="0" style="text-align: center; font-weight: 700; color: #0A192F; border: none; background: transparent; width: 100%;"></td></tr>
                    </tbody>
                    <tfoot>
                        <tr><th style="text-align: left; padding-left: 15px; font-size: 12px;">JUMLAH B</th><th id="hitung-jumlah-b" style="font-size: 14px; color: #0A192F;">0</th></tr>
                    </tfoot>
                </table>
            </div>

            <div style="background: linear-gradient(135deg, #0A192F 0%, #112240 100%); border-radius: 8px; padding: 15px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; box-shadow: 0 4px 10px rgba(0,0,0,0.15); border-bottom: 4px solid #D4AF37;">
                <label style="font-weight: 700; color: #D4AF37; font-size: 14px; letter-spacing: 1px;">SISA KAS</label>
                <span id="hitung-sisa-kas" style="font-weight: 700; color: #fff; font-size: 20px;">0</span>
            </div>

            <div class="table-container" style="margin-bottom: 25px;">
                <table class="lux-table">
                    <thead>
                        <tr><th style="font-size: 9px; width: 30%; padding: 10px 2px;">TARGET HARIAN</th><th style="font-size: 9px; width: 30%; padding: 10px 2px;">TOTAL</th><th style="font-size: 9px; width: 15%; padding: 10px 2px;">HARI</th><th style="font-size: 9px; width: 25%; padding: 10px 2px;">TOTAL AKHIR</th></tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="text-align: left; font-weight: 600; font-size: 9px; padding: 10px 5px; color: #0A192F;">TARGET UANG</td>
                            <td><input type="text" id="th-uang-total1" readonly style="text-align: center; font-size: 11px; padding: 5px 0; border: none; background: transparent; font-weight: bold; width: 100%;"></td>
                            <td><input type="text" id="th-uang-hari" readonly style="text-align: center; font-size: 12px; padding: 5px 0; border: none; background: transparent; font-weight: bold; width: 100%;"></td>
                            <td id="th-uang-total2" style="font-weight: 700; font-size: 11px; color: #D4AF37;">0</td>
                        </tr>
                        <tr>
                            <td style="text-align: left; font-weight: 600; font-size: 9px; padding: 10px 5px; color: #0A192F;">TARGET DROP</td>
                            <td><input type="text" id="th-drop-total1" readonly style="text-align: center; font-size: 11px; padding: 5px 0; border: none; background: transparent; font-weight: bold; width: 100%;"></td>
                            <td><input type="text" id="th-drop-hari" readonly style="text-align: center; font-size: 12px; padding: 5px 0; border: none; background: transparent; font-weight: bold; width: 100%;"></td>
                            <td id="th-drop-total2" style="font-weight: 700; font-size: 11px; color: #D4AF37;">0</td>
                        </tr>
                        <tr>
                            <td style="text-align: left; font-weight: 600; font-size: 9px; padding: 10px 5px; color: #0A192F;">TARGET STORTING</td>
                            <td><input type="text" id="th-storting-total1" readonly style="text-align: center; font-size: 11px; padding: 5px 0; border: none; background: transparent; font-weight: bold; width: 100%;"></td>
                            <td><input type="text" id="th-storting-hari" readonly style="text-align: center; font-size: 12px; padding: 5px 0; border: none; background: transparent; font-weight: bold; width: 100%;"></td>
                            <td id="th-storting-total2" style="font-weight: 700; font-size: 11px; color: #D4AF37;">0</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <button id="btn-simpan-berhitung" style="background: linear-gradient(135deg, #0A192F 0%, #112240 100%); color: #D4AF37; border: none; padding: 12px; width: 100%; border-radius: 8px; font-weight: bold; margin-top: 10px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                💾 SIMPAN HITUNGAN
            </button>
        </div>
    `;
}

export async function initBerhitung() {
    const now = new Date();
    const tahunIni = now.getFullYear();
    const bulanIni = now.getMonth();
    const tanggalHariIni = now.getDate();

    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const dateString = now.toLocaleDateString('id-ID', options);
    document.getElementById('tanggal-berhitung').innerText = dateString;

    function formatRibuan(angka) {
        return Math.round(angka).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
    function bersihkanTitik(stringAngka) {
        if(!stringAngka) return '0';
        return stringAngka.replace(/\./g, '');
    }

    let totalSisaBulanan = 0, sisaDropMurni = 0, totalBebanUnit = 0, dropMin10Persen = 0;
    const akhirBulan = new Date(tahunIni, bulanIni + 1, 0).getDate();
    let sisaHariKerja = 0;
    for (let i = tanggalHariIni; i <= akhirBulan; i++) {
        if (new Date(tahunIni, bulanIni, i).getDay() !== 0) sisaHariKerja++;
    }
    
    document.getElementById('label-target-sisa-hari').innerText = `TARGET ${sisaHariKerja} HARI KERJA`;
    document.getElementById('th-uang-hari').value = sisaHariKerja;
    document.getElementById('th-drop-hari').value = sisaHariKerja;
    document.getElementById('th-storting-hari').value = sisaHariKerja;

    // 1. Tarik Data Mingguan
    const dataMingguan = await getData('dataTargetMingguan');
    if (dataMingguan) {
        let totalMingguan = 0;
        const daftarHari = [
            { id: 'senin', indexHari: 1 }, { id: 'selasa', indexHari: 2 },
            { id: 'rabu', indexHari: 3 }, { id: 'kamis', indexHari: 4 },
            { id: 'jumat', indexHari: 5 }, { id: 'sabtu', indexHari: 6 }
        ];

        daftarHari.forEach(hari => {
            const r1 = parseFloat(bersihkanTitik(dataMingguan[`r1-${hari.id}`])) || 0;
            const r2 = parseFloat(bersihkanTitik(dataMingguan[`r2-${hari.id}`])) || 0;
            const jumlahBaris = r1 + r2;
            totalMingguan += jumlahBaris; 
            
            let sisaKejadian = 0;
            for (let i = tanggalHariIni; i <= akhirBulan; i++) {
                if (new Date(tahunIni, bulanIni, i).getDay() === hari.indexHari) sisaKejadian++;
            }
            totalSisaBulanan += (jumlahBaris * sisaKejadian); 
        });
        
        document.getElementById('hitung-target-mingguan').value = formatRibuan(totalMingguan);
        document.getElementById('hitung-target-sisa').value = formatRibuan(totalSisaBulanan);
    }

    // ==========================================
    // 2. Tarik Data Target Unit & RUMUS DROP (-10%)
    // ==========================================
    const dataTargetUnit = await getData('dataTargetUnit');
    if (dataTargetUnit) {
        // PENCARI DATA PINTAR: Apapun ID yang Anda pakai di Target Unit, ini akan mencarinya.
        let sisaDropMentah = dataTargetUnit['tu-sisa-drop'] || dataTargetUnit['sisa-drop'] || dataTargetUnit['target-sisa-drop'] || dataTargetUnit['drop'] || "0";
        
        // 1. Dapatkan Sisa Drop
        sisaDropMurni = parseFloat(bersihkanTitik(String(sisaDropMentah))) || 0;
        
        // 2. Terapkan Rumus: Sisa Drop - 10%
        dropMin10Persen = sisaDropMurni - (sisaDropMurni * 0.10); 
        
        // 3. Masukkan ke dalam input
        document.getElementById('hitung-drop-10').value = formatRibuan(dropMin10Persen);
    }

    // 3. Tarik Data Beban Unit
    const dataBeban = await getData('dataBebanUnit');
    if (dataBeban) {
        const bebanKeys = ['setoran-pusat', 'partisipasi', 'gaji', 'kontrak-rumah', 'akomodasi', 'transport', 'prestasi'];
        bebanKeys.forEach(key => {
            totalBebanUnit += (parseFloat(bersihkanTitik(dataBeban[`beban-${key}`])) || 0);
        });
        document.getElementById('hitung-beban-unit').value = formatRibuan(totalBebanUnit);
    }

    function kalkulasiSemua() {
        const persen = parseFloat(document.getElementById('pilihan-persen-target').value) || 100;
        const targetPersenValue = totalSisaBulanan * (persen / 100);
        document.getElementById('hitung-target-persen').value = formatRibuan(targetPersenValue);

        const uangKas = parseFloat(bersihkanTitik(document.getElementById('hitung-uang-kas').value)) || 0;
        const pipilan = parseFloat(bersihkanTitik(document.getElementById('hitung-pipilan').value)) || 0;
        
        const jumlahA = targetPersenValue + uangKas + pipilan;
        document.getElementById('hitung-jumlah-a').innerText = formatRibuan(jumlahA);

        const jumlahB = totalBebanUnit + dropMin10Persen; 
        document.getElementById('hitung-jumlah-b').innerText = formatRibuan(jumlahB);

        const sisaKas = jumlahA - jumlahB;
        document.getElementById('hitung-sisa-kas').innerText = formatRibuan(sisaKas);

        const targetUangTotal = totalBebanUnit - uangKas;
        const targetDropTotal = sisaDropMurni; 
        const targetStortingTotal = targetUangTotal + dropMin10Persen;

        document.getElementById('th-uang-total1').value = formatRibuan(targetUangTotal);
        document.getElementById('th-drop-total1').value = formatRibuan(targetDropTotal);
        document.getElementById('th-storting-total1').value = formatRibuan(targetStortingTotal);

        const totalAkhirUang = sisaHariKerja > 0 ? (targetUangTotal / sisaHariKerja) : 0;
        const totalAkhirDrop = sisaHariKerja > 0 ? (targetDropTotal / sisaHariKerja) : 0;
        const totalAkhirStorting = sisaHariKerja > 0 ? (targetStortingTotal / sisaHariKerja) : 0;

        document.getElementById('th-uang-total2').innerText = formatRibuan(totalAkhirUang);
        document.getElementById('th-drop-total2').innerText = formatRibuan(totalAkhirDrop);
        document.getElementById('th-storting-total2').innerText = formatRibuan(totalAkhirStorting);
    }

    const inputIds = ['pilihan-persen-target', 'hitung-uang-kas', 'hitung-pipilan'];

    const semuaInputManual = document.querySelectorAll('input:not([readonly])');
    semuaInputManual.forEach(input => {
        input.addEventListener('input', function(e) {
            const nilaiBersih = e.target.value.replace(/[^0-9]/g, '');
            if(nilaiBersih !== "") e.target.value = formatRibuan(nilaiBersih);
            else e.target.value = "";
            kalkulasiSemua();
        });
    });

    document.getElementById('pilihan-persen-target').addEventListener('change', kalkulasiSemua);

    const savedData = await getData('dataBerhitung');
    if (savedData) {
        inputIds.forEach(id => {
            if (savedData[id] && document.getElementById(id)) {
                document.getElementById(id).value = savedData[id];
            }
        });
    }
    
    kalkulasiSemua();

    document.getElementById('btn-simpan-berhitung').addEventListener('click', async () => {
        const dataToSave = {};
        inputIds.forEach(id => {
            dataToSave[id] = document.getElementById(id).value;
        });
        await saveData('dataBerhitung', dataToSave);
        const btn = document.getElementById('btn-simpan-berhitung');
        btn.innerHTML = '✅ TERSIMPAN AMAN!';
        btn.style.background = '#28a745';
        setTimeout(() => {
            btn.innerHTML = '💾 SIMPAN HITUNGAN';
            btn.style.background = 'linear-gradient(135deg, #0A192F 0%, #112240 100%)';
        }, 2000);
    });
}
