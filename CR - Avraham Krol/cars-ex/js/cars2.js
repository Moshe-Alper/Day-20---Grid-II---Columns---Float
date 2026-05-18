'use strict'
const CAR_AMOUNT = 30

function onInit() {
	renderCars()
}

function renderCars() {
	const container = document.querySelector('.container')
	const imgs = ['audu-mea', 'fiak-ibasa', 'mitsu-bashi', 'subali-pesha']

	var carsHtml = ''
	for (var i = 0; i < CAR_AMOUNT; i++) {
		const txtLength = getRandomIntInclusive(1, 3)
		const txt = getTxt(txtLength)
		const img = getImgName(imgs)

		carsHtml += `
            <article class="card">
                <header>
                    <hgroup>
                        <h2>Title</h2>
                        <p>Sub title</p>
                    </hgroup>
                    <img src="car-img/${img}.png" alt="${img}">
                </header>
                ${txt}
                <div class="cta">
                    <p class="price">$6,099</p>
                    <button>Buy</button>
                </div>
            </article>`
	}

	container.innerHTML = carsHtml
}

function getTxt(count) {
	var txt = ''

	for (var i = 0; i < count; i++) {
		txt += `<p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus inventore eos fuga?</p>`
	}
	return txt
}

function getImgName(imgs) {
	const length = imgs.length
	const idx = getRandomIntInclusive(0, length - 1)

	return imgs[idx]
}
