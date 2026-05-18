'use strict';

const LENGTH = 18;

function onInit() {
  renderItems();
}

function renderItems() {
  const gridContainer = document.querySelector('.grid-container');
  var cardHTML = '';

  for (var i = 1; i <= LENGTH; i++) {
    cardHTML += `
            <card class="card card-${i}">Card</card>
    `;
  }

  gridContainer.innerHTML = cardHTML;
}
