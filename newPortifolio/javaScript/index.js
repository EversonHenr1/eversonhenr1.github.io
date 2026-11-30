const contactForm = document.querySelector('#contact-form');
const contactStatus = contactForm.querySelector('.contact-status');
const contactSubmit = contactForm.querySelector('.contact-submit');
const contactSubmitLabel = contactSubmit.querySelector('.contact-submit__label');
const contactSuccess = document.querySelector('#contact-success');

const contactFields = Array.from(contactForm.querySelectorAll('.contact-field input, .contact-field textarea'));
const contactMessage = contactForm.querySelector('#message');
const contactMessageCounter = contactForm.querySelector('#message-counter');
let contactSending = false;
function updateContactSubmit() {
    contactSubmit.disabled = contactSending || !contactFields.every(field => field.validity.valid && (field.id === 'email' ? field.value.trim().length > 0 : field.value.trim().length >= 5));
}
function resizeContactMessage() {
    contactMessage.style.height = 'auto';
    contactMessage.style.height = Math.min(contactMessage.scrollHeight, 200) + 'px';
    contactMessageCounter.textContent = contactMessage.value.length.toLocaleString('pt-BR') + ' / 5.000 caracteres';
}
function validateContactField(field, showEmpty = false) {
    const value = field.value.trim();
    field.setCustomValidity('');
    let message = '';
    if (!value) message = 'Preencha este campo.';
    else if (field.id === 'email') {
        const parts = value.split('@');
        if (parts.length === 1) message = 'Inclua @ no e-mail, por exemplo: nome@exemplo.com.';
        else if (parts.length !== 2 || !parts[0]) message = 'Informe o nome antes do @, por exemplo: nome@exemplo.com.';
        else if (!parts[1]) message = 'Informe o dom\u00ednio ap\u00f3s o @, por exemplo: exemplo.com.';
        else if (!parts[1].includes('.')) message = 'Inclua um ponto no dom\u00ednio, por exemplo: exemplo.com.';
        else if (!parts[1].split('.').pop()) message = 'Informe o texto ap\u00f3s o ponto, por exemplo: .com.';
        else if (parts[1].split('.').some(part => !part) || field.validity.typeMismatch) message = 'Confira o formato do e-mail, por exemplo: nome@exemplo.com.';
    } else if (value.length < 5) message = 'Digite pelo menos 5 caracteres.';
    else if (field.id === 'message' && value.split(/\s+/).length > 2500) message = 'A mensagem pode ter no m\u00e1ximo 2.500 palavras.';
    field.setCustomValidity(message);
    const wrapper = field.closest('.contact-field');
    const showState = Boolean(value);
    const valid = !message;
    wrapper.classList.toggle('is-valid', showState && valid);
    wrapper.classList.toggle('is-invalid', showState && !valid);
    if (showState && !valid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    wrapper.querySelector('.contact-field__state').innerHTML = showState ? '<i class="fa fa-' + (valid ? 'check-circle' : 'exclamation-circle') + '"></i>' : '';
    wrapper.querySelector('.contact-field__feedback').textContent = showState && !valid ? message : '';
}
contactFields.forEach(field => {
    field.addEventListener('input', () => { validateContactField(field); if (field === contactMessage) resizeContactMessage(); updateContactSubmit(); });
    field.addEventListener('blur', () => validateContactField(field, true));
});
contactForm.addEventListener('reset', () => {
    contactSubmit.disabled = true;
    requestAnimationFrame(resizeContactMessage);
    contactFields.forEach(field => {
        field.setCustomValidity('');
        field.removeAttribute('aria-invalid');
        const wrapper = field.closest('.contact-field');
        wrapper.classList.remove('is-valid', 'is-invalid');
        wrapper.querySelector('.contact-field__state').textContent = '';
        wrapper.querySelector('.contact-field__feedback').textContent = '';
    });
});

contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    contactStatus.hidden = true;
    contactSending = true;
    updateContactSubmit();
    contactSubmitLabel.textContent = 'Enviando...';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(contactForm)
        });
        const result = await response.json();
        if (!response.ok || result.success !== true) throw new Error('Falha no envio');
        contactMessage.value = '';
        contactMessage.setCustomValidity('');
        contactMessage.removeAttribute('aria-invalid');
        const messageField = contactMessage.closest('.contact-field');
        messageField.classList.remove('is-valid', 'is-invalid');
        messageField.querySelector('.contact-field__state').textContent = '';
        messageField.querySelector('.contact-field__feedback').textContent = '';
        resizeContactMessage();
        contactSuccess.showModal();
    } catch {
        contactStatus.textContent = 'Não foi possível enviar sua mensagem. Tente novamente.';
        contactStatus.hidden = false;
    } finally {
        contactSending = false;
        updateContactSubmit();
        contactSubmitLabel.innerHTML = 'Enviar mensagem <i class="fa fa-arrow-right" aria-hidden="true"></i>';
    }
});

const bars = document.querySelector('#barras');
const menu = document.querySelector('#menu');
let menuCloseTimer;
function fecharMenu() {
    clearTimeout(menuCloseTimer);
    bars.setAttribute('aria-expanded', 'false');
    bars.setAttribute('aria-label', 'Abrir menu');
    menu.inert = true;
    menu.classList.add('menu--closing');
    menuCloseTimer = setTimeout(() => {
        menu.hidden = true;
        menu.classList.remove('menu--closing');
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200);
}
bars.addEventListener('click', () => {
    if (bars.getAttribute('aria-expanded') === 'true') {
        fecharMenu();
        return;
    }
    clearTimeout(menuCloseTimer);
    menu.classList.remove('menu--closing');
    menu.hidden = false;
    menu.inert = false;
    bars.setAttribute('aria-expanded', 'true');
    bars.setAttribute('aria-label', 'Fechar menu');
});
menu.addEventListener('click', event => { if (event.target.closest('a')) fecharMenu(); });
document.addEventListener('click', event => {
    if (bars.getAttribute('aria-expanded') === 'true' && !menu.contains(event.target) && !bars.contains(event.target) && !event.target.closest('#theme-toggle')) {
        fecharMenu();
    }
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && bars.getAttribute('aria-expanded') === 'true') {
        fecharMenu();
        bars.focus();
    }
});

// Navegação dos slides da experiência principal.
const experienceLogos = {
    van: 'vaninteligente.com.br',
    nucleo: 'nucleoligas.com.br',
    pajucara: 'viapajucara.com.br',
    x: 'xsupermercados.com.br'
};
function createExperienceLogo(company, placement) {
    const logo = document.createElement('img');
    logo.className = `experience-logo experience-logo--${placement}`;
    logo.alt = '';
    logo.loading = 'lazy';
    logo.addEventListener('error', () => { logo.hidden = true; });
    logo.src = `https://www.google.com/s2/favicons?domain=${experienceLogos[company]}&sz=128`;
    return logo;
}
document.querySelectorAll('[data-experience]').forEach(button => {
    button.prepend(createExperienceLogo(button.dataset.experience, 'timeline'));
});
document.querySelectorAll('[data-panel]').forEach(panel => {
    panel.querySelector('.experience-featured__header').prepend(createExperienceLogo(panel.dataset.panel, 'heading'));
});
document.querySelectorAll('[data-experience]').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('experiencia').dataset.company = button.dataset.experience;
        document.querySelectorAll('[data-experience]').forEach(item => {
            const selected = item === button;
            item.classList.toggle('is-active', selected);
            item.setAttribute('aria-pressed', String(selected));
        });
        document.querySelectorAll('[data-panel]').forEach(panel => {
            panel.hidden = panel.dataset.panel !== button.dataset.experience;
        });
    });
});
const experienceSlides = Array.from(document.querySelectorAll('.experience-slide'));
const experienceCounter = document.querySelector('.experience-counter');
let experienceSlideIndex = 0;
function changeExperienceSlide(direction) {
    experienceSlideIndex = (experienceSlideIndex + direction + experienceSlides.length) % experienceSlides.length;
    experienceSlides.forEach((slide, index) => {
        slide.classList.remove('experience-slide--enter');
        slide.style.removeProperty('transform');
        slide.hidden = index !== experienceSlideIndex;
    });
    const activeSlide = experienceSlides[experienceSlideIndex];
    activeSlide.style.setProperty('--slide-direction', direction);
    void activeSlide.offsetWidth;
    activeSlide.classList.add('experience-slide--enter');
    experienceCounter.textContent = (experienceSlideIndex + 1) + ' / ' + experienceSlides.length;
}
document.querySelectorAll('[data-slide]').forEach(button => {
    button.addEventListener('click', () => changeExperienceSlide(button.dataset.slide === 'next' ? 1 : -1));
});
let experienceDrag = null;
experienceSlides.forEach(slide => {
    slide.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        experienceDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    });
    slide.addEventListener('pointermove', event => {
        if (!experienceDrag || event.pointerId !== experienceDrag.id) return;
        const dx = event.clientX - experienceDrag.x;
        const dy = event.clientY - experienceDrag.y;
        if (!experienceDrag.dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
            experienceDrag.dragging = true;
            slide.setPointerCapture(event.pointerId);
            slide.classList.remove('experience-slide--enter');
            slide.classList.add('is-dragging');
        }
        if (experienceDrag.dragging) {
            event.preventDefault();
            slide.style.transform = 'translateX(' + dx + 'px)';
        }
    });
    function finishDrag(event) {
        if (!experienceDrag || event.pointerId !== experienceDrag.id) return;
        if (experienceDrag.dragging) {
            const dx = event.clientX - experienceDrag.x;
            slide.classList.remove('is-dragging');
            slide.style.removeProperty('transform');
            if (event.type === 'pointerup' && Math.abs(dx) > Math.min(80, slide.clientWidth * .15)) {
                changeExperienceSlide(dx < 0 ? 1 : -1);
            }
        }
        experienceDrag = null;
    }
    slide.addEventListener('pointerup', finishDrag);
    slide.addEventListener('pointercancel', finishDrag);
    slide.addEventListener('lostpointercapture', event => {
        if (event.target === slide) finishDrag(event);
    });
});
//Inserir projetos
    //guardar o pai
    const paiProje = document.querySelector("#paiProj")
    //Modelo dos projetos
    class proj{
        constructor(background,titulo,texto,icone,urls,alerta,link,tecn){
            this.background = background;
            this.titulo=titulo;
            this.texto = texto;
            this.icone = icone;
            this.urls = urls;
            this.alerta = alerta;
            this.link = link
            this.tecn = Array.isArray(tecn) ? tecn:[];
        }
        inserir(){
            //Instanciar os elementos
            const temProje = document.querySelector('#projTemp').content.firstElementChild.cloneNode(true);
            const temProjeP = temProje.querySelector("p")
            const temProjeH1 = temProje.querySelector("h4")
            const temProjeI = temProje.querySelector("i")
            const temProjeA = temProje.querySelector("a")
            const temTecnDiv = temProje.querySelector(".tecnologias")
            //Alterar os elementos com objetos
            const projectImage = temProje.querySelector('.projeto-imagem');
            projectImage.src = this.background;
            projectImage.alt = 'Imagem do projeto ' + this.titulo;
            temProjeP.textContent = this.texto;
            temProjeH1.textContent = this.titulo;
            if(this.urls==""){
                temProje.style.cursor = "no-drop"
            }
            if(this.icone == ""){ //SE icone estiver vazio colocar essa classe padrão
                temProjeI.classList.add("fa-link");
            }else{
                temProjeI.classList.add(this.icone);
            }
            if (this.urls) { temProjeA.href = this.urls; } else { temProjeA.removeAttribute("href"); temProjeA.removeAttribute("target"); }
            //retornar o templade
            this.tecn.map((e,i,a)=>{
                var imge = document.createElement("img")
                imge.src= e
                imge.alt = ""
                imge.alt = e.split('/').pop().replace(/\.png$/, '').replace('html-5', 'HTML5').replace('css-3', 'CSS3').replace('js', 'JavaScript').replace('servidor-sql', 'SQL').replace('sqlite', 'SQLite').replace('node', 'Node.js').replace('react', 'React').replace('java', 'Java').replace('xml', 'XML');
                imge.title = imge.alt;
                temTecnDiv.appendChild(imge)
            })

            return temProje;
        }
    }
        //Tecnologias
        const html = "./imagens/lings/html-5.png"
        const css = "./imagens/lings/css-3.png"
        const javascript = "./imagens/lings/js.png"
        const react = "./imagens/lings/react.png"
        const java = "./imagens/lings/java.png"
        const xml = "./imagens/lings/xml.png"
        const sql = "./imagens/lings/servidor-sql.png"
        const sqlite ="./imagens/lings/sqlite.png"
        const node ="./imagens/lings/node.png"
        const mongo = "./imagens/lings/mongo.png"

        //Criar Objetos com dados do projetos
         const proj1 = new proj("./imagens/projetos/zoo.png","zoologico de guarulhos","Projeto acâdemico (primeiro site), reformulação site site Zoologico de Guarulhos","","https://eversonhenr1.github.io/site_Zoologico_Guarulhos/Zoologico/",null,null,[html,css])
        const proj2 = new proj("./imagens/projetos/cpfitness.png","Academia CP Fitness","Projeto acâdemico (primeiro site com banco de dados), desenvolver um site que tenha Banco da dados SQL","","https://eversonhenr1.github.io/site_Cp_Fitness/Home/","Site = Cancel\n\nVideo = OK","https://www.youtube.com/watch?v=0IAMcx7rZpA",[html,css,javascript,sql])
        const proj3 = new proj("./imagens/projetos/zologico.png","Zoologico reformulado","Em processo de Desenvolvimento. Reformulação do meu primeiro site com novos conhecimentos adquiridos","fa-lock","","Site em Desenvolvimento",null,[html,css,javascript])
        const proj4 = new proj("./imagens/projetos/farn2.png","Farm","Projeto em desenvolvimento, com o objetivo de criar um  aplicativo em react para compartilhar de receitas","fa-youtube-play","https://youtu.be/8BvZLbKZq7c",null,null,[react,html,css,javascript])
        const proj5 = new proj("./imagens/projetos/multiplica.png","Multiplica","Aplicativo de finanças desenvolvido em JAVA, XML, SQL Lite no Android Studio","fa-youtube-play","https://www.youtube.com/watch?v=cGCnGwEJFhk",null,null,[java,xml,sqlite])
        const proj6 = new proj("./imagens/projetos/bigode.png","Farm (API)","Api desenvolvida utilizando node e sql essa api tem a capacidade de registrar novas receitas, e novos usuarios, tendo todos os comando basicos de uma api","fa-youtube-play","https://www.youtube.com/watch?v=Rbnt9zzvNEU",null,null,[node,sql])
        const proj7 = new proj ("./imagens/projetos/js.png","Projetos JavaScript","Algums projetos para visualizar meus conhecimentos em javascript esses projetos foram construido de maneira basicas","","https://eversonhenr1.github.io/projetosJS/Projetos%20JavaScript/",null,null,[html,css,javascript])
        //Criar Array com todos os projetos
        let arrProj = [proj1,proj2,proj3,proj4,proj5,proj6,proj7];


const projectElements = arrProj.map(project => project.inserir());
projectElements[arrProj.indexOf(proj6)].classList.add('projeto--farm-api');
const projectGroup = document.createElement('div');
projectGroup.className = 'projects-group';
paiProje.appendChild(projectGroup);

const previousProjects = document.querySelector('#projects-prev');
const nextProjects = document.querySelector('#projects-next');
const projectsPagination = document.querySelector('.projects-pagination');
let projectsPerPage = 4;
let currentProjectPage = 0;

function showProjectPage(index, animate = true) {
    const pageCount = Math.ceil(projectElements.length / projectsPerPage);
    const page = Math.max(0, Math.min(index, pageCount - 1));
    if (animate && page === currentProjectPage) return;

    const direction = page > currentProjectPage ? 1 : -1;
    const focused = document.activeElement;
    currentProjectPage = page;
    const firstProject = page * projectsPerPage;
    projectGroup.replaceChildren(...projectElements.slice(firstProject, firstProject + projectsPerPage));
    projectGroup.classList.remove('projects-group--enter');
    if (animate) {
        projectGroup.style.setProperty('--projects-direction', direction);
        void projectGroup.offsetWidth;
        projectGroup.classList.add('projects-group--enter');
    }

    previousProjects.disabled = page === 0;
    nextProjects.disabled = page === pageCount - 1;
    projectsPagination.textContent = `Página ${page + 1} de ${pageCount}`;
    if (projectGroup.contains(focused)) focused.focus({ preventScroll: true });
    if (focused === previousProjects && previousProjects.disabled) nextProjects.focus({ preventScroll: true });
    if (focused === nextProjects && nextProjects.disabled) previousProjects.focus({ preventScroll: true });
}

function syncProjectLayout() {
    const columns = Number(getComputedStyle(paiProje).getPropertyValue('--project-columns')) || 4;
    if (columns === projectsPerPage && projectGroup.childElementCount) return;
    const firstProject = currentProjectPage * projectsPerPage;
    projectsPerPage = columns;
    showProjectPage(Math.floor(firstProject / columns), false);
}

previousProjects.addEventListener('click', () => showProjectPage(currentProjectPage - 1));
nextProjects.addEventListener('click', () => showProjectPage(currentProjectPage + 1));
window.addEventListener('resize', syncProjectLayout);
syncProjectLayout();

// Reconhece o gesto horizontal sem bloquear a rolagem vertical ou o zoom.
let projectDrag = null;
paiProje.addEventListener('dragstart', event => event.preventDefault());
paiProje.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    projectDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
});
paiProje.addEventListener('pointermove', event => {
    if (!projectDrag || event.pointerId !== projectDrag.id) return;
    const dx = event.clientX - projectDrag.x;
    const dy = event.clientY - projectDrag.y;
    if (!projectDrag.dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        projectDrag.dragging = true;
        paiProje.setPointerCapture(event.pointerId);
        projectGroup.classList.remove('projects-group--enter');
        paiProje.classList.add('is-dragging');
    }
    if (projectDrag.dragging) {
        projectGroup.style.setProperty('--project-drag', `${dx * .2}px`);
    }
});
function finishProjectDrag(event) {
    if (!projectDrag || event.pointerId !== projectDrag.id) return;
    if (projectDrag.dragging) {
        const dx = event.clientX - projectDrag.x;
        const threshold = Math.min(80, paiProje.clientWidth * .15);
        paiProje.classList.remove('is-dragging');
        projectGroup.style.removeProperty('--project-drag');
        if (event.type === 'pointerup' && Math.abs(dx) > threshold) {
            showProjectPage(currentProjectPage + (dx < 0 ? 1 : -1));
        }
    }
    projectDrag = null;
}
paiProje.addEventListener('pointerup', finishProjectDrag);
paiProje.addEventListener('pointercancel', finishProjectDrag);
paiProje.addEventListener('lostpointercapture', event => {
    if (event.target === paiProje) finishProjectDrag(event);
});

const themeToggle = document.querySelector('#theme-toggle');
themeToggle.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark-theme');
    themeToggle.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
});

// O texto completo permanece disponivel para leitores de tela e sem JavaScript.
const heroTitle = document.querySelector('#hero-title');
const typingCursor = document.querySelector('#home .cursor');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let typingTimer;
function startTyping() {
    clearTimeout(typingTimer);
    const title = heroTitle.parentElement.getAttribute('aria-label');
    if (reducedMotion.matches) { heroTitle.textContent = title; typingCursor.hidden = true; return; }
    let index = 0;
    typingCursor.hidden = false;
    heroTitle.textContent = '';
    function typeNext() {
        if (index < title.length) {
            heroTitle.textContent = title.slice(0, ++index);
            typingTimer = setTimeout(typeNext, 120);
        } else {
            typingCursor.hidden = true;
        }
    }
    typeNext();
}
startTyping();
reducedMotion.addEventListener('change', startTyping);

// Atualiza a secao ativa e o progresso durante a rolagem.
const sectionLinks = Array.from(document.querySelectorAll('.section-progress a'));
const sections = sectionLinks.map(link => document.querySelector(link.getAttribute('href')));
let progressPending = false;
function updateSectionProgress() {
    const marker = window.scrollY + window.innerHeight * 0.4;
    let active = 0;
    sections.forEach((section, index) => { if (section.offsetTop <= marker) active = index; });
    document.body.classList.toggle('home-controls-light', active === 0);
    sectionLinks.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
    progressPending = false;
}
function requestProgressUpdate() {
    if (!progressPending) { progressPending = true; requestAnimationFrame(updateSectionProgress); }
}
window.addEventListener('scroll', requestProgressUpdate, { passive: true });
window.addEventListener('resize', requestProgressUpdate);
updateSectionProgress();


const footerYear = document.querySelector('#footer-year');
if (footerYear) footerYear.textContent = new Date().getFullYear();

const floatingNavigation = document.querySelector('#floating-navigation');
const floatingIcon = floatingNavigation.querySelector('.floating-action__icon');
const contactSection = document.querySelector('#contato');
function updateFloatingNavigation() {
    const atContact = contactSection.getBoundingClientRect().top <= window.innerHeight * .5;
    const destination = atContact ? '#home' : '#contato';
    if (floatingNavigation.hash === destination) return;
    floatingNavigation.href = destination;
    const label = atContact ? 'Voltar ao topo' : 'Ir para contato';
    floatingNavigation.setAttribute('aria-label', label);
    floatingNavigation.title = label;
    floatingIcon.classList.remove('floating-icon--change');
    void floatingIcon.offsetWidth;
    floatingIcon.classList.add('floating-icon--change');
}
window.addEventListener('scroll', updateFloatingNavigation, { passive: true });
window.addEventListener('resize', updateFloatingNavigation);
updateFloatingNavigation();
