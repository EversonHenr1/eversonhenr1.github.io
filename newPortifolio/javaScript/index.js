const contactForm = document.querySelector('#contact-form');
const contactStatus = contactForm.querySelector('.contact-status');
const contactSubmit = contactForm.querySelector('.contact-submit');
const contactSuccess = document.querySelector('#contact-success');

contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    contactStatus.hidden = true;
    contactSubmit.disabled = true;
    contactSubmit.textContent = 'Enviando...';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(contactForm)
        });
        const result = await response.json();
        if (!response.ok || result.success !== true) throw new Error('Falha no envio');
        contactForm.reset();
        contactSuccess.showModal();
    } catch {
        contactStatus.textContent = 'Não foi possível enviar sua mensagem. Tente novamente.';
        contactStatus.hidden = false;
    } finally {
        contactSubmit.disabled = false;
        contactSubmit.innerHTML = 'Enviar mensagem <i class="fa fa-arrow-right" aria-hidden="true"></i>';
    }
});

const skillDialog = document.querySelector('#skill-dialog');
const skillTitle = skillDialog.querySelector('#skill-title');
const skillDescription = skillDialog.querySelector('#skill-description');
const skillCategory = skillDialog.querySelector('.skill-dialog__category');
const skillDialogIcon = skillDialog.querySelector('.skill-dialog__icon');
const defaultSkillDescription = skillDescription.textContent;
let activeSkillCard;

const skills = document.querySelector('#habilidades');
const featuredSkills = skills.querySelector('.skills-featured');
const featuredGrid = featuredSkills.querySelector('.skills-grid');
const featuredCards = [...skills.querySelectorAll('.skills-groups [data-featured]')];
featuredCards.sort((a, b) => Number(a.dataset.featured) - Number(b.dataset.featured));
featuredCards.forEach(card => {
    const item = card.closest('li').cloneNode(true);
    const copy = item.querySelector('.skill-card');
    copy.removeAttribute('data-featured');
    copy.dataset.category = card.closest('.skills-group').querySelector('h3').textContent;
    featuredGrid.append(item);
});
featuredSkills.hidden = featuredGrid.children.length === 0;

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            observer.unobserve(target);
            target.classList.add('skill-card--revealed');
            const value = target.querySelector('.skill-card__value');
            const level = Number(value.dataset.level);
            const started = performance.now();
            function count(now) {
                const progress = Math.min(1, (now - started) / 750);
                value.textContent = Math.round(level * (1 - (1 - progress) ** 3)) + '%';
                if (progress < 1) requestAnimationFrame(count);
            }
            requestAnimationFrame(count);
        });
    }, { threshold: 0.2 });
    skills.querySelectorAll('.skill-card__value').forEach(value => {
        value.textContent = '0%';
        const card = value.closest('.skill-card');
        card.classList.add('skill-card--animated');
        observer.observe(card);
    });
}

skills.addEventListener('click', event => {
    const card = event.target.closest('.skill-card');
    if (!card) return;

    activeSkillCard = card;
    skillTitle.textContent = card.querySelector('.skill-name').textContent;
    skillCategory.textContent = card.dataset.category || card.closest('.skills-group').querySelector('h3').textContent;
    skillDialog.style.setProperty('--tech-color', card.style.getPropertyValue('--tech-color'));
    skillDescription.textContent = card.dataset.description || defaultSkillDescription;
    skillDialogIcon.replaceChildren(card.querySelector('.skill-icon').cloneNode(true));
    skillDialog.showModal();
});

skillDialog.addEventListener('click', event => {
    if (event.target === skillDialog) skillDialog.close();
});

skillDialog.addEventListener('close', () => {
    activeSkillCard.focus({ preventScroll: true });
});

const bars = document.querySelector('#barras');
const menu = document.querySelector('#menu');
let menuCloseTimer;
function fecharMenu() {
    clearTimeout(menuCloseTimer);
    bars.setAttribute('aria-expanded', 'false');
    bars.setAttribute('aria-label', 'Abrir menu');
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
    bars.setAttribute('aria-expanded', 'true');
    bars.setAttribute('aria-label', 'Fechar menu');
});
menu.addEventListener('click', event => { if (event.target.closest('a')) fecharMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { fecharMenu(); bars.focus(); } });

// Navegação dos slides da experiência principal.
const experienceLogos = {
    van: 'vaninteligente.com.br',
    nucleo: 'nucleoligas.com.br',
    pajucara: 'viapajucara.com.br',
    x: 'xsupermercados.com.br'
};
document.querySelectorAll('[data-experience]').forEach(button => {
    const logo = document.createElement('img');
    logo.className = 'experience-logo experience-logo--timeline';
    logo.src = `https://www.google.com/s2/favicons?domain=${experienceLogos[button.dataset.experience]}&sz=128`;
    logo.alt = '';
    logo.loading = 'lazy';
    button.prepend(logo);
});
document.querySelectorAll('[data-panel]').forEach(panel => {
    const logo = document.createElement('img');
    logo.className = 'experience-logo experience-logo--heading';
    logo.src = `https://www.google.com/s2/favicons?domain=${experienceLogos[panel.dataset.panel]}&sz=128`;
    logo.alt = '';
    logo.loading = 'lazy';
    panel.querySelector('.experience-featured__header').prepend(logo);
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
document.querySelectorAll('[data-slide]').forEach(button => {
    button.addEventListener('click', () => {
        const direction = button.dataset.slide === 'next' ? 1 : -1;
        experienceSlideIndex = (experienceSlideIndex + direction + experienceSlides.length) % experienceSlides.length;
        experienceSlides.forEach((slide, index) => { slide.hidden = index !== experienceSlideIndex; });
        experienceCounter.textContent = `${experienceSlideIndex + 1} / ${experienceSlides.length}`;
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
            let temProje = document.querySelector("#projTemp").cloneNode(true)
            const temProjeP = temProje.querySelector("p")
            const temProjeH1 = temProje.querySelector("h4")
            const temProjeI = temProje.querySelector("i")
            const temProjeA = temProje.querySelector("a")
            const temTecnDiv = temProje.querySelector(".tecnologias")
            //remover o id
            temProje.removeAttribute("id")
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
        const proj6 = new proj("./imagens/projetos/bigode.png","Api (Projeto Farm)","Api desenvolvida utilizando node e sql essa api tem a capacidade de registrar novas receitas, e novos usuarios, tendo todos os comando basicos de uma api","fa-youtube-play","https://www.youtube.com/watch?v=Rbnt9zzvNEU",null,null,[node,sql])
        const proj7 = new proj ("./imagens/projetos/js.png","Projetos JavaScript","Algums projetos para visualizar meus conhecimentos em javascript esses projetos foram construido de maneira basicas","","https://eversonhenr1.github.io/projetosJS/Projetos%20JavaScript/",null,null,[html,css,javascript])
        //Criar Array com todos os projetos
        let arrProj = [proj1,proj2,proj3,proj4,proj5,proj6,proj7];


        arrProj.forEach((e,i)=>{ //Inseir os Projetos na pagina
            paiProje.appendChild(arrProj[i].inserir())
        })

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
    const title = 'Desenvolvedor Full Stack';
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

