// These constants refer to the modal window and the textbox displayed on it

const DIALOG = document.querySelector('dialog');
const CONSEQUENCE_TEXT = document.querySelector('#consequence');


// This constant holds the filepaths to the different icons

const CONSEQUENCE_ICONS = {
    'highest': 'images/highest.png',
    'mid-high': 'images/mid-high.png',
    'middle': 'images/middle.png',
    'mid-low': 'images/mid-low.png',
    'lowest': 'images/lowest.png'
}


// Returns the key for the icon, depending on the score passed in
function getConsequenceIcon(score, best) {
    if (best == 5) {
        if (score == 5) return 'highest';
        if (score == 4) return 'mid-high';
        if (score == 3) return 'middle';
        if (score == 2) return 'mid-low';
        return 'lowest';
    } else {
        // if best possible score for a scenario == 4, don't use 3rd icon
        if (score == 4) return 'highest';
        if (score == 3) return 'mid-high';
        if (score == 2) return 'mid-low';
        return 'lowest';
    }
}


// Opens the consequence modal
// Text is a string containing the text content of the consequence to be shown
export function showConsequence(text, score, best) {
    if(!text) return;

    const ICON = getConsequenceIcon(score, best);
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