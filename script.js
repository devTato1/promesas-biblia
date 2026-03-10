const promises = [
    {
        verse: "Mira que te mando que te esfuerces y seas valiente, {{name}}; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
        ref: "Josué 1:9",
        context: "Es un recordatorio de que no necesitas ser fuerte por tu cuenta; la presencia de Dios te acompaña y te sostiene en cada paso y decisión que tomes."
    },
     {
        verse: "No temas, {{name}}, porque yo te redimi; te puse nombre, mia eres tu.",
        ref: "Isaias 43:1",
        context: "Dios te recuerda que eres Su creacion mas preciada y que siempre cuida de ti."
    },
    {
        verse: "Con amor eterno te he amado, {{name}}; por tanto, te prolongue mi misericordia.",
        ref: "Jeremias 31:3",
        context: "Su amor no tiene fin ni condiciones. Siempre hay una nueva oportunidad en Sus brazos."
    },
    {
        verse: "Jehova te bendiga, {{name}}, y te guarde; Jehova haga resplandecer su rostro sobre ti.",
        ref: "Numeros 6:24-25",
        context: "Una bendicion de paz total y proteccion divina sobre cada paso que des."
    },
    {
        verse: "Jehova se gozara sobre ti con alegria, callara de amor, se regocijara sobre ti con canticos, {{name}}.",
        ref: "Sofonias 3:17",
        context: "El celebra tu vida y encuentra alegria en verte crecer y ser feliz."
    },
    {
        verse: "Porque yo se los pensamientos que tengo acerca de vosotros, {{name}}, pensamientos de paz y no de mal.",
        ref: "Jeremias 29:11",
        context: "Dios tiene un plan hermoso para tu vida. Su futuro para ti esta lleno de esperanza."
    },
    {
        verse: "Todo lo puedo en Cristo que me fortalece, {{name}}.",
        ref: "Filipenses 4:13",
        context: "Ninguna carga es demasiado pesada cuando caminas de la mano del que todo lo puede."
    },
    {
        verse: "Dios es nuestro amparo y fortaleza, {{name}}, nuestro pronto auxilio en las tribulaciones.",
        ref: "Salmo 46:1",
        context: "En cada tormenta de la vida, tienes un refugio seguro que nunca falla."
    },
    {
        verse: "El da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas. {{name}}, no desfallecera ni se cansara.",
        ref: "Isaias 40:29",
        context: "Cuando sientas que ya no puedes mas, El renueva tus fuerzas como las del aguila."
    },
    {
        verse: "Confiad en El en todo tiempo, {{name}}; derramad delante de El vuestro corazon.",
        ref: "Salmo 62:8",
        context: "Puedes abrirle tu corazon a Dios sin miedo a ser juzgada. El te escucha siempre."
    },
    {
        verse: "Jehova esta cerca de los quebrantados de corazon, {{name}}, y salva a los contritos de espiritu.",
        ref: "Salmo 34:18",
        context: "En los momentos mas oscuros, El esta mas cerca de ti que en cualquier otro momento."
    },
    {
        verse: "Echa sobre Jehova tu carga, {{name}}, y El te sustentara.",
        ref: "Salmo 55:22",
        context: "No tienes que cargar tus preocupaciones sola. El invita a que se las entregues."
    },
    {
        verse: "El sana a los quebrantados de corazon, {{name}}, y venda sus heridas.",
        ref: "Salmo 147:3",
        context: "Cada herida que llevas tiene cura en Sus manos. El es el medico del alma."
    },
    {
        verse: "Mas yo, {{name}}, soy tu escudo, y tu galardon sera sobremanera grande.",
        ref: "Genesis 15:1",
        context: "Dios mismo es tu proteccion y tu recompensa. Nada de lo bueno que hagas pasara desapercibido."
    },
    {
        verse: "Bendita tu entre todas las mujeres, {{name}}, y bendito el fruto de tu fe.",
        ref: "Lucas 1:42",
        context: "Eres portadora de bendicion. Tu fe trae frutos que tocan la vida de quienes te rodean."
    }
];

function escapeHtml(value) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

/* === Slider state === */
let currentIndex = 0;
let totalCards = 0;
let startX = 0;

function goTo(index) {
    const track = document.getElementById('cards-container');
    const dots  = document.querySelectorAll('.dot');
    currentIndex = (index + totalCards) % totalCards;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
}

/* === Modal === */
function openModal(ref, verse, context) {
    document.getElementById('modalRef').textContent = ref;
    document.getElementById('modalVerse').innerHTML = '"' + verse + '"';
    document.getElementById('modalContext').textContent = context;
    const overlay = document.getElementById('verse-modal');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('verse-modal').classList.add('hidden');
    document.body.style.overflow = '';
}

/* === Input Enter key === */
const userNameInput = document.getElementById('userName');
if (userNameInput) {
    userNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); revealContent(); }
    });
}

/* === Reveal === */
function revealContent() {
    const name = document.getElementById('userName').value.trim();
    if (name.length < 2) { alert('Por favor, ingresa tu nombre.'); return; }

    const loginScreen = document.getElementById('login-screen');
    const mainContent = document.getElementById('main-content');
    const container   = document.getElementById('cards-container');
    const dotsContainer = document.getElementById('dotsContainer');

    const safeName = escapeHtml(name);
    const highlightedName = `<span class="highlighted-name">${safeName}</span>`;

    /* Build cards */
    container.innerHTML = '';
    dotsContainer.innerHTML = '';
    totalCards = promises.length;
    currentIndex = 0;

    promises.forEach((p, i) => {
        const verseHtml = p.verse.replace('{{name}}', highlightedName);

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span class="reference">${p.ref}</span>
            <div class="verse">"${verseHtml}"</div>
            <div class="context">${p.context}</div>
            <p class="click-hint">Toca para ver completo &rarr;</p>
        `;
        card.addEventListener('click', () => openModal(p.ref, verseHtml, p.context));
        container.appendChild(card);

        /* dot */
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Ir al versiculo ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
    });

    /* Arrow buttons */
    document.getElementById('prevBtn').onclick = () => goTo(currentIndex - 1);
    document.getElementById('nextBtn').onclick = () => goTo(currentIndex + 1);

    /* Touch / swipe */
    container.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    container.addEventListener('touchend', (e) => {
        const diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) goTo(currentIndex + (diff > 0 ? 1 : -1));
    });

    /* Modal close */
    document.getElementById('modalClose').onclick = closeModal;
    document.getElementById('verse-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowRight') goTo(currentIndex + 1);
        if (e.key === 'ArrowLeft')  goTo(currentIndex - 1);
    });

    /* Transition */
    loginScreen.style.opacity = '0';
    setTimeout(() => {
        loginScreen.classList.add('hidden');
        mainContent.style.display = 'flex';
        setTimeout(() => mainContent.classList.add('fade-in'), 100);
    }, 800);
}
