
let currentMarker = 'hl-yellow';

// Marker rangini tanlash
function setMarker(color) {
    currentMarker = `hl-${color}`;
}

// Matnni belgilash funksiyasi
document.addEventListener('mouseup', () => {
    let selection = window.getSelection();
    if (selection.toString().length > 0) {
        let range = selection.getRangeAt(0);
        let span = document.createElement('span');
        span.className = currentMarker;
        range.surroundContents(span);
        
        // Bu yerda LocalStorage-ga saqlash kodini yozishingiz mumkin
        saveHighlights();
    }
});

// Sahifani saqlash (LocalStorage)
function saveProgress(page) {
    localStorage.setItem('last_read_page', page);
}

// Sahifani yuklash
window.onload = () => {
    const lastPage = localStorage.getItem('last_read_page');
    if (lastPage) {
        console.log("Siz oxirgi marta " + lastPage + "-sahifada edingiz.");
        // Sahifani o'sha joyga surish logikasi...
    }
};

function clearSelection() {
    window.getSelection().removeAllRanges();
}