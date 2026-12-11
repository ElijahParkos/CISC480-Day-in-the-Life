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

// Holds a function to be called when the popup is closed, which moves to the next scenario

let nextScenario = () => {};

// Opens the consequence modal
// Text is a string containing the text content of the consequence to be shown
// Score and best are numbers, representing the score and best possible score for the choice selected
// next is a function which will be set into nextScenario
export function showConsequence(text, score, best, next) {
    if(!text) {
        next();
        return;
    }

    nextScenario = next;

    const ICON = getConsequenceIcon(score, best);
    document.querySelector('#consequence-icon').src = CONSEQUENCE_ICONS[ICON];
    document.querySelector('dialog').dataset.icon = ICON;

    CONSEQUENCE_TEXT.textContent = text;
    DIALOG.showModal();
}


// Closes the consequence modal
// progress is a boolean which represents whether the scenario should progress or not
export function closeConsequence(progress = true) {
    DIALOG.close();
    if(progress) nextScenario();
}


// These constants reference the close and retry buttons on the modal

const CLOSE_POPUP_BTN = document.getElementById('close-popup');
const RETRY_POPUP_BTN = document.getElementById('retry-popup');


// Make it so clicking the buttons close the modal

CLOSE_POPUP_BTN.addEventListener('click', closeConsequence);
RETRY_POPUP_BTN.addEventListener('click', ()=>{closeConsequence(false)});