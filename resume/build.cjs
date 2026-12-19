// Run from the repository root with docx 9.18 installed. See resume/README.md.
const fs = require('node:fs');
const { Document, Packer, Paragraph, TextRun, ExternalHyperlink, LevelFormat, HeadingLevel } = require('docx');
const { profiles, highlights, jobs } = require('./content.cjs');
const blue = '2147DB';
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const filename = (track, en) => 'cv' + (track === 'lead' ? '' : '-php') + (en ? '-en' : '') + '.html';

async function build(track, en) {
    const t = (ru,eng) => en ? eng : ru;
    const pick = pair => pair[Number(en)];
    const profile = profiles[track];
    const lang = t('ru','en');
    const name = t('Антон Крёкин','Anton Krekin');
    const target = profile.title;
    const home = t('index.html','en.html');
    const alt = filename(track,!en);
    const basename = 'Anton-Krekin-' + (track === 'lead' ? '' : 'Senior-PHP-') + lang;
    const contacts = [
        ['nevinny@gmail.com','mailto:nevinny@gmail.com'],
        ['t.me/zyablik','https://t.me/zyablik'],
        ['github.com/nevinny','https://github.com/nevinny'],
        ['antonkrekin.github.io','https://antonkrekin.github.io/' + (en?'en.html':'')]
    ];
    const skills = [
        pick(profile.focus),
        'PHP 8, Symfony 6, Symfony 7, Doctrine ORM, API Platform, REST API, SOLID, DDD.',
        'MySQL, PostgreSQL, Redis, RabbitMQ, Symfony Messenger, Elasticsearch, ClickHouse.',
        'Linux, Git, Docker, GitLab CI/CD, Ansible, PHPUnit, PHPStan, Rector, Playwright, Sentry, Grafana.'
    ];
    const sections = {
        about:t('Профессиональный профиль','Professional Summary'),
        skills:t('Ключевые навыки','Technical Skills'),
        jobs:t('Опыт работы','Work Experience'),
        languages:t('Языки','Languages'),
        education:t('Образование','Education')
    };
    const education=t('Московский государственный институт инженерной экологии. Компьютерная графика, неоконченное высшее образование.',
        'Moscow State Institute of Engineering Ecology. Undergraduate studies in computer graphics, degree not completed.');
    const languages=t('Русский — родной, английский — B2, немецкий — A1.','Russian (native), English (B2), German (A1).');
    const history=jobs.map((j,i)=>({
        role:pick(j.role), dates:pick(j.dates), company:pick(j.company), stack:j.stack,
        bullets:(i===0?profile.highlights.map(key=>highlights[key]):j.bullets).map(pick)
    }));
    history[0].bullets.unshift(track==='lead'
        ? t('Отвечаю за технические решения в девяти направлениях. Ставлю задачи, провожу ревью кода и разбираю инциденты с командой.',
            'Lead technical decisions across nine workstreams. Plan tasks, review code and run incident reviews with the team.')
        : t('Руковожу командой из 3–5 разработчиков. Развиваю PHP-монолит маркетплейса аренды автомобилей и провожу ревью кода.',
            'Lead a team of 3–5 developers. Develop the PHP monolith behind a car rental marketplace and review code.'));
    const tech=t('Технологии','Technologies');
    const tabs = ['lead','senior'].map(key=>{
        const text=key==='lead'?'Tech Lead':'Senior PHP Developer';
        return key===track ? '<b aria-current="page">'+text+'</b>' : '<a href="'+filename(key,en)+'">'+text+'</a>';
    }).join('\n        ');
    const title=name+' — '+target;
    const html=`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${esc(pick(profile.intro))}">
  <link rel="alternate" hreflang="${t('en','ru')}" href="${alt}">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/style.css?v=5">
</head>
<body class="cv">
  <header class="wrap cv-nav">
    <a href="${home}">← ${t('Портфолио','Portfolio')}</a>
    <a href="${alt}" hreflang="${t('en','ru')}" lang="${t('en','ru')}" aria-label="${t('English résumé','Резюме на русском')}">${t('EN','RU')}</a>
    <a class="download" href="assets/${basename}.pdf" download aria-label="${t('Скачать PDF','Download PDF')}">PDF</a>
    <a class="download word" href="assets/${basename}.docx" download aria-label="${t('Скачать DOCX','Download DOCX')}">DOCX</a>
  </header>
  <main class="wrap resume">
    <nav class="versions" aria-label="${t('Версии резюме','Résumé versions')}">
        ${tabs}
    </nav>
    <h1>${name}</h1>
    <p class="role">${target}</p>
    <div class="cv-contacts">
      ${contacts.map(([v,u])=>'<a href="'+u+'">'+v+'</a>').join('\n      ')}
    </div>
    <p>${esc(pick(profile.intro))}</p>
    <h2>${sections.skills}</h2>
    <ul>
      ${skills.map(s=>'<li>'+esc(s)+'</li>').join('\n      ')}
    </ul>
    <h2>${sections.jobs}</h2>
    ${history.map(job=>`<article>
      <h3>${job.role}</h3>
      <p>${job.company}</p>
      <div class="period">${job.dates}</div>
      <ul>
        ${job.bullets.map(s=>'<li>'+esc(s)+'</li>').join('\n        ')}
      </ul>
      <p class="stack">${job.stack}</p>
    </article>`).join('\n    ')}
    <h2>${sections.languages}</h2>
    <p>${languages}</p>
    <h2>${sections.education}</h2>
    <p>${education}</p>
  </main>
</body>
</html>
`;
    fs.writeFileSync(filename(track,en),html);

    const paragraphs=[];
    function line(text,{size=23,color='1A202C',bold=false,before=0,after=76,keepNext=false,bullet=false,pageBreakBefore=false,heading}={}){
        paragraphs.push(new Paragraph({children:typeof text==='string'?[new TextRun({text,size,bold,color})]:text,
            spacing:{before,after,line:290},keepNext,keepLines:true,pageBreakBefore,heading,
            ...(bullet ? {numbering:{reference:'items',level:0}} : {})}));
    }
    function heading(s){
        line(s,{heading:HeadingLevel.HEADING_1,size:25,color:blue,bold:true,before:186,after:80,keepNext:true});
    }
    line(name,{size:46,bold:true,after:28,keepNext:true});
    line(target,{size:27,bold:true,color:blue,after:76,keepNext:true});
    const links=[];
    contacts.forEach(([text,link],i)=>{
        if(i) links.push(new TextRun({text:'   |   ',size:19,color:'657085'}));
        links.push(new ExternalHyperlink({link,children:[new TextRun({text,size:20,color:'18378E'})]}));
    });
    line(links);
    heading(sections.about);
    line(pick(profile.intro));
    heading(sections.skills);
    skills.forEach(s=>line(s,{after:39,size:22}));
    heading(sections.jobs);
    history.forEach((job,i)=>{
        line(job.role,{heading:HeadingLevel.HEADING_2,size:24,bold:true,before:i===0?20:185,after:22,keepNext:true,pageBreakBefore:i===2});
        line(job.company,{size:22,bold:true,after:15,keepNext:true});
        line(job.dates,{size:20,color:'434D61',after:63,keepNext:true});
        job.bullets.forEach(s=>line(s,{bullet:true,after:66}));
        line([new TextRun({text:tech+' — ',bold:true,size:20}),new TextRun({text:job.stack,size:20})],{before:15,after:20});
    });
    heading(sections.languages);line(languages);
    heading(sections.education);line(education);
    const headerStyle={run:{font:'Arial',bold:true,size:25,color:blue},paragraph:{spacing:{before:120,after:60},keepNext:true}};
    const doc = new Document({
        creator:name,title,description:target,
        styles:{default:{document:{run:{font:'Arial',size:22,color:'1A202C'}},heading1:headerStyle,heading2:{...headerStyle,run:{...headerStyle.run,color:'1A202C',size:24}}}},
        numbering:{config:[{reference:'items',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:300,hanging:300}},run:{font:'Arial'}}}]}]},
        sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:820,bottom:840,left:1000,right:1000}}},children:paragraphs}]
    });
    fs.writeFileSync('assets/'+basename+'.docx',await Packer.toBuffer(doc));
}
(async()=>{for(const track of Object.keys(profiles)) for(const en of [false,true]) await build(track,en)})().catch(err=>{console.error(err);process.exitCode=1});
