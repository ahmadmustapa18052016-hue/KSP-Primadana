import { renderTargetMingguan, initTargetMingguan } from './views/targetMingguan.js';
import { renderTargetUnit, initTargetUnit } from './views/targetUnit.js';
import { renderBebanUnit, initBebanUnit } from './views/bebanUnit.js';
import { renderBerhitung, initBerhitung } from './views/berhitung.js';
import { renderLaporan, initLaporan } from './views/laporan.js'; // IMPORT MENU BARU

const contentArea = document.getElementById('app-content');
const buttons = {
    mingguan: document.getElementById('nav-mingguan'),
    unit: document.getElementById('nav-unit'),
    beban: document.getElementById('nav-beban'),
    berhitung: document.getElementById('nav-berhitung'),
    laporan: document.getElementById('nav-laporan') // TAMBAHAN MENU BARU
};

window.switchTab = function(tabName) {
    Object.values(buttons).forEach(btn => btn.classList.remove('active'));
    buttons[tabName].classList.add('active');
    contentArea.innerHTML = '';

    if (tabName === 'mingguan') {
        contentArea.innerHTML = renderTargetMingguan();
        initTargetMingguan(); 
    } else if (tabName === 'unit') {
        contentArea.innerHTML = renderTargetUnit();
        initTargetUnit(); 
    } else if (tabName === 'beban') {
        contentArea.innerHTML = renderBebanUnit();
        initBebanUnit();
    } else if (tabName === 'berhitung') {
        contentArea.innerHTML = renderBerhitung();
        initBerhitung(); 
    } else if (tabName === 'laporan') { // ROUTING MENU BARU
        contentArea.innerHTML = renderLaporan();
        initLaporan(); 
    }
};

// ==========================================
// FITUR KEAMANAN PIN (LOCK SCREEN)
// ==========================================
function renderPinScreen() {
    const pinContainer = document.createElement('div');
    pinContainer.id = 'pin-screen';
    pinContainer.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: linear-gradient(135deg, #0A192F 0%, #112240 100%); 
        z-index: 9999; display: flex; flex-direction: column;
        justify-content: center; align-items: center; color: #D4AF37;
        font-family: 'Poppins', sans-serif;
    `;
    
    pinContainer.innerHTML = `
        <img src="logo.png" style="width: 80px; margin-bottom: 15px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.5);">
        <h2 style="margin: 0 0 5px 0; font-size: 22px; letter-spacing: 1px;">KSP PRIMADANA</h2>
        <p style="font-size: 11px; color: #fff; margin-bottom: 30px; opacity: 0.8; letter-spacing: 1px;">SISTEM OPERASIONAL UNIT</p>
        
        <input type="password" id="pin-input" inputmode="numeric" placeholder="***" style="text-align: center; font-size: 24px; padding: 12px; width: 50%; border-radius: 8px; border: 2px solid #D4AF37; background: #fff; color: #0A192F; outline: none; letter-spacing: 8px; font-weight: bold;">
        
        <button id="btn-login" style="margin-top: 25px; padding: 12px 35px; background: #D4AF37; color: #0A192F; border: none; border-radius: 8px; font-weight: bold; font-size: 14px; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
            BUKA APLIKASI 🔓
        </button>
    `;
    document.body.appendChild(pinContainer);

    document.getElementById('btn-login').addEventListener('click', () => {
        const inputPin = document.getElementById('pin-input').value;
        const PIN_RAHASIA = "123456"; 

        if (inputPin === PIN_RAHASIA) {
            pinContainer.style.opacity = '0';
            pinContainer.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                pinContainer.style.display = 'none';
                switchTab('mingguan'); 
            }, 500);
        } else {
            alert("❌ PIN Salah! Akses ditolak.");
            document.getElementById('pin-input').value = '';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderPinScreen(); 
});
