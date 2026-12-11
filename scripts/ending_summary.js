import { getDayType } from './scenario_controller.js'
import { CHOICE_HISTORY, getPercent, getRank, getComment } from './choice_history.js';


// These constants hold the container for text and choice buttons

const TEXT_CONTAINER = document.querySelector('.text-container');
const CHOICE_CONTAINER = document.querySelector('.choice-container');


// Hides the elements normally shown during gameplay
function hideGame() {
    TEXT_CONTAINER.style.display = 'none';
    CHOICE_CONTAINER.style.display = 'none';
}


// When clicked, SCORE_TOGGLE toggles the visibility of the SCORE_TEXT

const SCORE_TOGGLE = document.querySelector('.score-toggle');
const SCORE_TEXT = document.querySelector('#score-text');
SCORE_TOGGLE.addEventListener('click', ()=>{SCORE_TEXT.hidden = !SCORE_TEXT.hidden});


// When clicked, PLAY_AGAIN reloads the page

const PLAY_AGAIN = document.querySelector('#play-again');
PLAY_AGAIN.addEventListener('click', () => {
    location.reload();
});


// Toggles whether an accordion button is currently open
// Item is the element for the button
// Open is whether that button will be open
function openAccordion(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.accordion-content-description').hidden = !open;
    
    item.querySelector('.accordion-icon').textContent = open ? '−' : '+';
}

// Creates an accordion button
// Number is the number in the list that this item is
// Entry is an object containing the recorded choice
// Parent is the element that this accordion button will be appended to 
function createAccordion(number, entry, parent) {
    const ITEM = document.createElement('div');
    ITEM.className = 'accordion-content';

    const HEADING = document.createElement('p');
    HEADING.className = 'accordion-heading';

    const TRIGGER = document.createElement('button');
    TRIGGER.type = 'button';
    TRIGGER.className = 'accordion-trigger';

    const TITLE = document.createElement('span');
    TITLE.className = 'accordion-content-title';

    TITLE.textContent = `${number}. ${entry.question}`;

    const ICON = document.createElement('span');
    ICON.className = 'accordion-icon';
    ICON.textContent = '+';

    TRIGGER.appendChild(TITLE);
    TRIGGER.appendChild(ICON);
    HEADING.appendChild(TRIGGER);

    const PANEL = document.createElement('div');
    PANEL.className = 'accordion-content-description';
    PANEL.hidden = true;

    const CHOICE = document.createElement('p');
    CHOICE.textContent = `You chose: ${entry.choice}`;
    PANEL.appendChild(CHOICE);

    const CONSEQUENCE = document.createElement('p');
    CONSEQUENCE.textContent = `Remember: ${entry.consequence}`;
    PANEL.appendChild(CONSEQUENCE);

    if (entry.score !== undefined) {
        const SCORE = document.createElement('p');
        SCORE.textContent = `Score: ${entry.score}/${entry.best}`;
        PANEL.appendChild(SCORE);
    }

    TRIGGER.addEventListener('click', () => {
        const willOpen = !ITEM.classList.contains('is-open');

        // one open at a time: delete this loop to allow several
        parent.querySelectorAll('.accordion-content').forEach((other) => {
            openAccordion(other, false);
        });

        openAccordion(ITEM, willOpen);
    });

    ITEM.appendChild(HEADING);
    ITEM.appendChild(PANEL);
    parent.appendChild(ITEM);
}


// Displays the ending screen, including the choices that the player made and their score
export function showEndingSummary() {
    hideGame();

    const PERCENTAGE = getPercent();
    const RANK_TEXT = getRank();
    const COMMENT = getComment();
    const TYPE = getDayType();


    // Change the body's style

    document.body.classList.add('ending');


    // Grab the ending screen element and show it

    const ENDING_SCREEN = document.querySelector('#ending-screen');
    ENDING_SCREEN.hidden = false;


    // Set the section heading's text based on the path chosen

    const SECTION_HEADING = document.querySelector('#section-heading');
    if (TYPE === 'Sunday') SECTION_HEADING.textContent  = 'How was your Sunday?';
    else SECTION_HEADING.textContent  = `How was your ${TYPE} Day?`;


    // Set rank text and show it

    const RANK = document.querySelector('#rank');
    RANK.textContent = RANK_TEXT;
    if (PERCENTAGE >= 70) RANK.style.color = 'var(--palette-green)';
    else if (PERCENTAGE < 40) RANK.style.color = '#c62828';
    else RANK.style.color = 'var(--palette-black)'
    RANK.hidden = false;


    // Show the ending content

    const ENDING_CONTENT = document.querySelector('#ending-content');
    ENDING_CONTENT.hidden = false;


    // Grab the accordion div, which is currently empty

    const ACCORDION = document.querySelector('.accordion');
    

    // Populate the accordion div with buttons

    for(let i=0; i<CHOICE_HISTORY.length; i++) {
        const CHOICE = CHOICE_HISTORY[i];
        createAccordion(i+1, CHOICE, ACCORDION)
    }


    // Show the comment container and populate it with the comment based on the player's score

    const COMMENT_CONTAINER = document.querySelector('#comment-container');
    COMMENT_CONTAINER.style.display = 'flex';

    const COMMENT_ELEMENT = document.querySelector('#comment');
    COMMENT_ELEMENT.textContent = COMMENT;


}
