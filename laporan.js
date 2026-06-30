import { saveData, getData } from '../storage.js';

export function renderLaporan() {
    return `
        <div class="card" style="padding: 15px;">
            <div style="text-align:center; color:#D4AF37; font-size:15px; margin-bottom:15px; font-weight:700; background:#0A192F; padding:10px; border-radius:6px; letter-spacing: 0.5px;">
                📄 HITUNGAN PENCAPAIAN <br> DAN SETORAN UNIT
            </div>
            
            <p style="font-size: 11px; color: #555; text-align: center; margin-bottom: 15px;">
                <i>Data ditarik otomatis. Pastikan Anda telah menekan tombol "Simpan Data" di menu Target Unit, Beban Unit, dan Berhitung.</i>
            </p>

            <div class="table-container" style="margin-bottom: 20px; border-top: 3px solid #D4AF37;">
                <table class="lux-table">
                    <thead>
                        <tr><th style="width: 45%; text-align: left; padding-left: 15px;">KETERANGAN</th><th>NILAI</th></tr>
                    </thead>
                    <tbody>
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">DROP</td><td><input type="text" id="lap-drop" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">SETORAN PUSAT</td><td><input type="text" id="lap-setoran" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">TARGET MINGGUAN</td><td><input type="text" id="lap-target-mingguan" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">PERSENTASE</td><td><input type="text" id="lap-persentase" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">ANGGOTA LANCAR</td><td><input type="text" id="lap-anggota" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">TARGET MACET</td><td><input type="text" id="lap-macet" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#555;">KONTRAK RUMAH</td><td><input type="text" id="lap-kontrak" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: bold; color:#D4AF37;">NASABAH BARU</td><td><input type="text" inputmode="numeric" id="lap-nasabah-baru" class="hitung-input" placeholder="0 Orang" style="text-align: center;"></td></tr>
                        
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: 600; color:#0A192F;">SISA KAS</td><td><input type="text" id="lap-sisa-kas" readonly style="text-align: center; border:none; background:transparent; font-weight:bold; color:#0A192F; width:100%;"></td></tr>
                        
                        <tr><td style="text-align: left; padding-left: 15px; font-size: 11px; font-weight: bold; color:#D4AF37;">SALDO LAPANGAN</td><td><input type="text" inputmode="numeric" id="lap-saldo-lapangan" class="hitung-input" placeholder="Rp 0" style="text-align: center;"></td></tr>
                    </tbody>
                </table>
            </div>

            <!-- TOMBOL SIMPAN & WA -->
            <button id="btn-simpan-laporan" style="background: linear-gradient(135deg, #0A192F 0%, #112240 100%); color: #D4AF37; border: none; padding: 12px; width: 100%; border-radius: 8px; font-weight: bold; margin-bottom: 10px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                💾 SIMPAN LAPORAN
            </button>
            <button id="btn-wa-laporan" style="background: #25D366; color: white; border: none; padding: 12px; width: 100%; border-radius: 8px; font-weight: bold; font-family: 'Poppins', sans-serif; font-size: 14px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.15); margin-bottom: 25px;">
                💬 KIRIM LAPORAN VIA WA
            </button>

            <!-- ========================================== -->
            <!-- FITUR BARU: BACKUP & RESTORE DATA -->
            <!-- ========================================== -->
            <div style="border-top: 2px dashed #ccc; padding-top: 15px;">
                <p style="text-align: center; font-size: 11px; color: #555; margin: 0 0 10px 0; font-weight: bold; letter-spacing: 1px;">PENGAMANAN DATA APLIKASI</p>
                <div style="display: flex; gap: 10px;">
                    <button id="btn-backup" style="flex: 1; background: #f8f9fa; color: #0A192F; border: 2px solid #0A192F; padding: 10px; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 11px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                        📥 BACKUP DATA
                    </button>
                    <button id="btn-restore" style="flex: 1; background: #f8f9fa; color: #D4AF37; border: 2px solid #D4AF37; padding: 10px; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 11px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                        📤 RESTORE DATA
                    </button>
                    <!-- Input file disembunyikan -->
                    <input type="file" id="file-import" accept=".json" style="display: none;">
                </div>
            </div>

        </div>
    `;
}

export async function initLaporan() {
    function formatRibuan(angka) {
        let num = Math.round(parseFloat(angka) || 0);
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
    function bersihkanTitik(val) {
        if (!val) return '0';
        return String(val).replace(/[^0-9-]/g, '') || '0';
    }

    let waDrop = 0, waSetoran = 0, waAnggota = "0", waMacet = 0, waKontrak = 0;
    let sisaKas = 0, totalMingguan = 0, persenTarget = 100;

    try {
        const dataTU = await getData('dataTargetUnit') || {};
        waDrop = parseFloat(bersihkanTitik(dataTU['unit-drop'] || dataTU['target-drop'])) || 0;
        waSetoran = parseFloat(bersihkanTitik(dataTU['unit-setoran'] || dataTU['target-setoran'])) || 0;
        
        let anggotaRaw = dataTU['unit-anggota-lancar'] || dataTU['unit-anggota'] || "0";
        waAnggota = String(anggotaRaw).replace(/[^0-9]/g, '');
        if (!waAnggota) waAnggota = "0";

        waMacet = parseFloat(bersihkanTitik(dataTU['unit-macet-masuk'] || dataTU['unit-macet'])) || 0;
        waKontrak = parseFloat(bersihkanTitik(dataTU['unit-kontrak-rumah'])) || 0;

        if (waKontrak === 0) {
            const dataBeban = await getData('dataBebanUnit') || {};
            waKontrak = parseFloat(bersihkanTitik(dataBeban['beban-kontrak-rumah'])) || 0;
        }

        const dataMingguan = await getData('dataTargetMingguan') || {};
        const hariList = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
        hariList.forEach(hari => {
            let r1 = parseFloat(bersihkanTitik(dataMingguan[`r1-${hari}`])) || 0;
            let r2 = parseFloat(bersihkanTitik(dataMingguan[`r2-${hari}`])) || 0;
            totalMingguan += (r1 + r2);
        });

        const dataBerhitung = await getData('dataBerhitung') || {};
        persenTarget = parseFloat(bersihkanTitik(dataBerhitung['pilihan-persen-target'])) || 100;
        
        let uangKas = parseFloat(bersihkanTitik(dataBerhitung['hitung-uang-kas'])) || 0;
        let pipilan = parseFloat(bersihkanTitik(dataBerhitung['hitung-pipilan'])) || 0;

        let sisaDropMurni = parseFloat(bersihkanTitik(dataTU['sisa-drop'])) || 0;
        let dropMin10 = sisaDropMurni - (sisaDropMurni * 0.10);

        let totalBebanUnit = 0;
        const dataBeban = await getData('dataBebanUnit') || {};
        const bebanKeys = ['setoran-pusat', 'partisipasi', 'gaji', 'kontrak-rumah', 'akomodasi', 'transport', 'prestasi'];
        bebanKeys.forEach(k => {
            totalBebanUnit += parseFloat(bersihkanTitik(dataBeban[`beban-${k}`])) || 0;
        });

        const now = new Date();
        const akhirBulan = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        let totalSisaBulanan = 0;

        hariList.forEach((hari, index) => {
            let indexHari = index + 1; 
            let r1 = parseFloat(bersihkanTitik(dataMingguan[`r1-${hari}`])) || 0;
            let r2 = parseFloat(bersihkanTitik(dataMingguan[`r2-${hari}`])) || 0;
            let jmlBaris = r1 + r2;
            
            let sisaKejadian = 0;
            for (let i = now.getDate(); i <= akhirBulan; i++) {
                if (new Date(now.getFullYear(), now.getMonth(), i).getDay() === indexHari) sisaKejadian++;
            }
            totalSisaBulanan += (jmlBaris * sisaKejadian);
        });

        let targetPersen = totalSisaBulanan * (persenTarget / 100);
        let jumlahA = targetPersen + uangKas + pipilan;
        let jumlahB = totalBebanUnit + dropMin10;
        
        sisaKas = jumlahA - jumlahB;
        if(isNaN(sisaKas) || jumlahA === 0) sisaKas = 0; 

    } catch (error) {
        console.error("Gagal meload data: ", error);
    }

    // TAMPILKAN KE LAYAR
    document.getElementById('lap-drop').value = "Rp " + formatRibuan(waDrop);
    document.getElementById('lap-setoran').value = "Rp " + formatRibuan(waSetoran);
    document.getElementById('lap-target-mingguan').value = "Rp " + formatRibuan(totalMingguan);
    document.getElementById('lap-persentase').value = persenTarget + "%";
    document.getElementById('lap-anggota').value = waAnggota + " Orang";
    document.getElementById('lap-macet').value = "Rp " + formatRibuan(waMacet);
    document.getElementById('lap-kontrak').value = "Rp " + formatRibuan(waKontrak);
    document.getElementById('lap-sisa-kas').value = "Rp " + formatRibuan(sisaKas);

    const inputIds = ['lap-nasabah-baru', 'lap-saldo-lapangan'];
    inputIds.forEach(id => {
        const el = document.getElementById(id);
        if(el) {
            el.addEventListener('input', function(e) {
                const nilaiBersih = e.target.value.replace(/[^0-9]/g, '');
                if(nilaiBersih !== "") e.target.value = formatRibuan(nilaiBersih);
                else e.target.value = "";
            });
        }
    });

    const dataLaporan = await getData('dataLaporan');
    if(dataLaporan) {
        inputIds.forEach(id => {
            if(dataLaporan[id] !== undefined) {
                document.getElementById(id).value = dataLaporan[id];
            }
        });
    }

    // TOMBOL SIMPAN
    document.getElementById('btn-simpan-laporan').addEventListener('click', async () => {
        const toSave = {};
        inputIds.forEach(id => {
            toSave[id] = document.getElementById(id).value;
        });
        await saveData('dataLaporan', toSave);
        
        const btn = document.getElementById('btn-simpan-laporan');
        btn.innerHTML = '✅ TERSIMPAN AMAN!';
        btn.style.background = '#28a745';
        setTimeout(() => {
            btn.innerHTML = '💾 SIMPAN LAPORAN';
            btn.style.background = 'linear-gradient(135deg, #0A192F 0%, #112240 100%)';
        }, 2000);
    });

    // TOMBOL WA
    document.getElementById('btn-wa-laporan').addEventListener('click', () => {
        const nasabahBaru = document.getElementById('lap-nasabah-baru').value || "0";
        const saldoLap = document.getElementById('lap-saldo-lapangan').value || "0";

        const pesan = `*HITUNGAN PENCAPAIAN DAN SETORAN UNIT*

♦ Drop : Rp ${formatRibuan(waDrop)}
♦ Setoran Pusat : Rp ${formatRibuan(waSetoran)}
♦ Target Mingguan : Rp ${formatRibuan(totalMingguan)}
♦ Persentase : ${persenTarget}%
♦ Anggota Lancar : ${waAnggota} Orang
♦ Target Macet : Rp ${formatRibuan(waMacet)}
♦ Kontrak Rumah : Rp ${formatRibuan(waKontrak)}
♦ Nasabah Baru : ${nasabahBaru} Orang
♦ Sisa Kas : Rp ${formatRibuan(sisaKas)}
♦ Saldo Lapangan : Rp ${saldoLap}

_Data dikirim otomatis dari Sistem Operasional Primadana_`;

        window.open(`https://wa.me/?text=${encodeURIComponent(pesan)}`, '_blank');
    });

    // ==========================================
    // LOGIKA BACKUP & RESTORE DATA
    // ==========================================
    
    // 1. Ekspor (Download) Data
    document.getElementById('btn-backup').addEventListener('click', () => {
        // Kumpulkan semua data dari memory HP
        const semuaData = {
            mingguan: localStorage.getItem('dataTargetMingguan'),
            targetUnit: localStorage.getItem('dataTargetUnit'),
            bebanUnit: localStorage.getItem('dataBebanUnit'),
            berhitung: localStorage.getItem('dataBerhitung'),
            laporan: localStorage.getItem('dataLaporan'),
            pin: localStorage.getItem('app_pin'),
            biometrik: localStorage.getItem('use_biometric')
        };

        // Ubah jadi file text JSON
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(semuaData));
        const downloadNode = document.createElement('a');
        
        // Buat nama file rapi dengan tanggal hari ini
        const tgl = new Date();
        const namaFile = `Backup_Primadana_${tgl.getDate()}-${tgl.getMonth()+1}-${tgl.getFullYear()}.json`;
        
        downloadNode.setAttribute("href", dataStr);
        downloadNode.setAttribute("download", namaFile);
        document.body.appendChild(downloadNode);
        downloadNode.click();
        downloadNode.remove();
        
        alert("📥 BACKUP BERHASIL!\nFile telah diunduh ke folder Download HP Anda. Simpan baik-baik file ini.");
    });

    // 2. Impor (Restore) Data
    const btnRestore = document.getElementById('btn-restore');
    const fileImport = document.getElementById('file-import');

    btnRestore.addEventListener('click', () => {
        // Konfirmasi agar tidak kepencet tidak sengaja
        if(confirm("⚠️ PERINGATAN!\nMerestore data akan menimpa data Anda saat ini. Lanjutkan?")) {
            fileImport.click(); 
        }
    });

    fileImport.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const dataImpor = JSON.parse(event.target.result);
                
                // Masukkan kembali ke memory HP
                if(dataImpor.mingguan) localStorage.setItem('dataTargetMingguan', dataImpor.mingguan);
                if(dataImpor.targetUnit) localStorage.setItem('dataTargetUnit', dataImpor.targetUnit);
                if(dataImpor.bebanUnit) localStorage.setItem('dataBebanUnit', dataImpor.bebanUnit);
                if(dataImpor.berhitung) localStorage.setItem('dataBerhitung', dataImpor.berhitung);
                if(dataImpor.laporan) localStorage.setItem('dataLaporan', dataImpor.laporan);
                if(dataImpor.pin) localStorage.setItem('app_pin', dataImpor.pin);
                if(dataImpor.biometrik) localStorage.setItem('use_biometric', dataImpor.biometrik);
                
                alert("✅ RESTORE SUKSES!\nSeluruh data berhasil dikembalikan. Aplikasi akan dimuat ulang.");
                window.location.reload(); // Muat ulang layar otomatis
            } catch (error) {
                alert("❌ GAGAL RESTORE!\nFile yang Anda masukkan salah atau rusak.");
                console.error(error);
            }
        };
        reader.readAsText(file);
    });
}
