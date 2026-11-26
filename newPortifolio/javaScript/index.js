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
function fecharMenu() {
    menu.hidden = true;
    bars.setAttribute('aria-expanded', 'false');
    bars.setAttribute('aria-label', 'Abrir menu');
}
bars.addEventListener('click', () => {
    const abrir = menu.hidden;
    menu.hidden = !abrir;
    bars.setAttribute('aria-expanded', String(abrir));
    bars.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
});
menu.addEventListener('click', event => { if (event.target.closest('a')) fecharMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { fecharMenu(); bars.focus(); } });

 //Experiencias Alterar

    //guardar elementos do container
    const btnEx = document.querySelectorAll("#lista-ex button")
    const titulo = document.getElementById("titulo")
    const data = document.getElementById("data")
    const text = document.getElementById("text")
    const site = document.getElementById("site")
    const linkedin = document.getElementById("linkedin")
        //Modelo Com Atributos
        class ex {
            constructor(titulo,data,txt,site,linkedin,siteop,linkop,display){
                this.titulo = titulo;
                this.data = data;
                this.txt = txt;
                this.site = site;
                this.linkedin = linkedin;
                this.siteop =siteop
                this.linkop = linkop
                this.display = display
            }
            alterar(){
                titulo.textContent = this.titulo;
                data.textContent = this.data;
                text.textContent = this.txt;
                site.href=this.site;
                linkedin.href = this.linkedin || "#";
                site.style.opacity=this.siteop
                linkedin.style.opacity=this.linkop
                site.style.display=this.display
                linkedin.style.display=this.linkedin ? this.display : "none"
            }
        }
        //Inserir objetos com todas as informações
        const ex0 = new ex("Jr / Estagiario Desenvolvimento Web C#","2023 a atual","Atualmente, trabalho no desenvolvimento de um sistema voltado para o transporte escolar, atuando em todas as fases do projeto, incluindo front-end, back-end e cloud; utilizando ASP.NET 6 MVC com Entity Framework. Além disso, auxilio no suporte técnico .","https://vaninteligente.com.br/","",1,0,"inline")
        const ex2 = new ex("Jovem aprendiz administrativo","2022 a 2023", "Dentro da empresa minhas principais atividades são: Realizar questionamento com motorista após realizarem suas viajens, Realizar a baixa de finalização de entregas, Realizar leituras de coletas e baixa-las no sistema, Fazer questionamentos e lançar ocorrencias no sistema, Arquivamento de entregas.","https://www.viapajucara.com.br/","https://www.linkedin.com/company/viapajucaratransportes/",1,1,"inline")
        const ex3 = new ex("Estagio Auxiliar Geral (contagem)","2021 a 2021","Dentro da empresa tinha como principais atividades: Realizar a contagem dos produtos no armazem e no espaço de vendas, Fazer lançamento dos resultados adquiros no sistema  Comunicão com o setor de inventario; Além  de ajudar no abastecimento, e atendimento ao cliente.","https://xsupermercados.com.br/","https://www.linkedin.com/company/x-supermercados/",1,1,"inline")
        const ex1 = new ex("Estagio Logistica","2023","Atualmente trabalho no setor de Logistica da Nucleo Ferroligas, tendo com função agendar coletas, preencher e editar planilhas , e atividades Administrativas além de ajudar em algumas coisas na parte de Tecnologia","https://nucleoligas.com.br/","https://www.linkedin.com/company/nucleoligas",1,1,"inline")


        //Criar a arr com todos os objetos
        const experi = []
        experi.push(ex0); experi.push(ex1); experi.push(ex2);
        experi.push(ex3);

            btnEx.forEach((e,i,a)=>{
                e.addEventListener("click",()=>{
                    a.forEach((e) => { e.classList.remove("btnHoverEX"); e.setAttribute("aria-pressed", "false"); });
                    experi[i].alterar();
                    e.classList.add("btnHoverEX");
                    e.setAttribute("aria-pressed", "true")
                })
            })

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
            temProje.style.backgroundImage = "url('"+this.background+"')";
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
const progressFill = document.querySelector('.section-progress__fill');
const progressTrack = document.querySelector('.section-progress__track');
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
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const progress = maxScroll ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressFill.style.transform = 'scaleY(' + progress + ')';
    progressTrack.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    progressTrack.setAttribute('aria-valuetext', Math.round(progress * 100) + '%');
    progressPending = false;
}
function requestProgressUpdate() {
    if (!progressPending) { progressPending = true; requestAnimationFrame(updateSectionProgress); }
}
window.addEventListener('scroll', requestProgressUpdate, { passive: true });
window.addEventListener('resize', requestProgressUpdate);
updateSectionProgress();

// Arrastar ou clicar na trilha percorre toda a pagina.
function scrollFromTrack(clientY) {
    const rect = progressTrack.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: fraction * maxScroll, behavior: 'instant' });
}
progressTrack.addEventListener('pointerdown', event => {
    event.preventDefault();
    progressTrack.setPointerCapture(event.pointerId);
    scrollFromTrack(event.clientY);
});
progressTrack.addEventListener('pointermove', event => {
    if (progressTrack.hasPointerCapture(event.pointerId)) scrollFromTrack(event.clientY);
});
progressTrack.addEventListener('keydown', event => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targets = { ArrowDown: window.scrollY + 100, ArrowUp: window.scrollY - 100, PageDown: window.scrollY + window.innerHeight, PageUp: window.scrollY - window.innerHeight, Home: 0, End: maxScroll };
    if (Object.prototype.hasOwnProperty.call(targets, event.key)) {
        event.preventDefault();
        window.scrollTo({ top: targets[event.key], behavior: 'instant' });
    }
});
