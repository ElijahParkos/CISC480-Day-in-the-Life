// These constants refer to the modal window and the textbox displayed on it

const DIALOG = document.querySelector('dialog');
const CONSEQUENCE_TEXT = document.querySelector('#consequence');


// This constant holds the filepaths to the different icons

const CONSEQUENCE_ICONS = {
    'highest': 'images/highest.png',
    'middle': 'images/middle.png',
    'lowest': 'images/lowest.png'
}


// Returns the key for the icon, depending on the score passed in
function getConsequenceIcon(score) {
    if (score >= 4) return 'highest';
    if (score == 3 | score == 2) return 'middle';
    return 'lowest'; 
}

// Opens the consequence modal
// Text is a string containing the text content of the consequence to be shown
export function showConsequence(text, score) {
    if(!text) return;

    const ICON = getConsequenceIcon(score);
    document.querySelector('#consequence-icon').src = CONSEQUENCE_ICONS[ICON];
    document.querySelector('dialog').dataset.icon = ICON;

    CONSEQUENCE_TEXT.textContent = text;
    DIALOG.showModal();
}


// Closes the consequence modal
export function closeConsequence() {
    DIALOG.close();
}


// This constant references the close button on the modal

const CLOSE_POPUP_BTN = document.getElementById('close-popup');


// Make it so clicking the button closes the modal

CLOSE_POPUP_BTN.addEventListener('click', closeConsequence);