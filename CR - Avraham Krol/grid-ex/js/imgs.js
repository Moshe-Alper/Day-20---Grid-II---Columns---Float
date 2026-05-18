'use strict';

const LENGTH = 18;

function onInit() {
  renderItems();
}

function renderItems() {
  const gridContainer = document.querySelector('.grid-container');
  var imgHTML = '';

  for (var i = 1; i <= LENGTH; i++) {
    imgHTML += `
            <img class="image" src="img/${i}.jpg" alt="img ${i}"></img>
    `;
  }

  gridContainer.innerHTML = imgHTML;
}
