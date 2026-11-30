// These constants refer to the modal window and the textbox displayed on it

const DIALOG = document.querySelector('dialog');
const CONSEQUENCE_TEXT = document.querySelector('#consequence');


// Opens the consequence modal
// Text is a string containing the text content of the consequence to be shown
export function showConsequence(text) {
    if(!text) return;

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