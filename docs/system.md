<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Инженерия систем — живой конспект</title>
<style>
  :root{
    --paper:#FBFAF7; --grid:#E8EAE4; --ink:#26312B; --soft:#68766D;
    --good:#2E7B4F; --bad:#A6432D; --line:#C9CFC6; --mark:#EAF3EC;
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  html{scroll-behavior:smooth;}
  @media (prefers-reduced-motion: reduce){ html{scroll-behavior:auto;} }
  body{
    background:var(--paper);
    background-image:linear-gradient(var(--grid) 1px, transparent 1px),
                     linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size:28px 28px;
    color:var(--ink);
    font-family:'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif;
    font-size:17px; line-height:1.68;
  }
  .sheet{max-width:760px; margin:0 auto; padding:56px 24px 96px;
    background:linear-gradient(to bottom, rgba(251,250,247,.92), rgba(251,250,247,.92));}
  header{margin-bottom:40px;}
  .kicker{font-family:ui-monospace,'SF Mono','Cascadia Mono',Consolas,monospace;
    font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:var(--good);}
  h1{font-size:34px; line-height:1.15; font-weight:600; margin:10px 0 14px; letter-spacing:-.01em;}
  .lede{color:var(--soft); font-size:16.5px; max-width:58ch;}
  .rule{border:none; border-top:1px solid var(--line); margin:34px 0;}

  /* Оглавление — единственная таблица тела */
  table.toc{width:100%; border-collapse:collapse; font-size:15px;}
  table.toc caption{text-align:left; font-family:ui-monospace,Consolas,monospace;
    font-size:12px; letter-spacing:.12em; text-transform:uppercase; color:var(--soft); padding-bottom:10px;}
  table.toc th{font-family:ui-monospace,Consolas,monospace; font-weight:500; font-size:11.5px;
    letter-spacing:.1em; text-transform:uppercase; color:var(--soft);
    text-align:left; padding:6px 10px; border-bottom:1px solid var(--ink);}
  table.toc td{padding:9px 10px; border-bottom:1px solid var(--line); vertical-align:top;}
  table.toc td.q{font-style:italic; color:var(--soft);}
  table.toc td.k{font-family:ui-monospace,Consolas,monospace; font-size:13px;}
  table.toc a{color:var(--ink); text-decoration:none; border-bottom:1px solid var(--good);}
  table.toc a:hover, table.toc a:focus-visible{background:var(--mark); outline:2px solid var(--good); outline-offset:1px;}

  table.toc tr.part-row td{font-family:ui-monospace,Consolas,monospace; font-size:11px;
    letter-spacing:.14em; text-transform:uppercase; color:var(--good);
    border-bottom:1px solid var(--good); padding:20px 10px 5px;}
  .parthead{margin-top:88px; font-family:ui-monospace,Consolas,monospace; font-size:12px;
    letter-spacing:.16em; text-transform:uppercase; color:var(--good);
    border-bottom:1px solid var(--good); padding-bottom:8px;}
  .parthead + section{margin-top:34px;}
  section{margin-top:64px;}
  .qmark{font-family:ui-monospace,Consolas,monospace; color:var(--good); font-size:13px; letter-spacing:.08em;}
  h2{font-size:24px; font-weight:600; font-style:italic; line-height:1.3; margin:6px 0 16px; max-width:34ch;}
  p{margin:0 0 14px; max-width:66ch;}
  p b{font-weight:600;}
  .term{font-family:ui-monospace,Consolas,monospace; font-size:.86em; background:var(--mark);
    padding:1px 5px; border-radius:3px;}
  figure{margin:24px 0 8px; padding:18px 14px 12px; border:1px solid var(--line);
    border-radius:6px; background:rgba(255,255,255,.65);}
  figure svg{display:block; width:100%; height:auto;}
  figcaption{font-family:ui-monospace,Consolas,monospace; font-size:12.5px; color:var(--soft);
    padding:10px 4px 0; line-height:1.55;}
  figcaption b{color:var(--ink); font-weight:600;}
  .footnote{font-family:ui-monospace,Consolas,monospace; font-size:12.5px; color:var(--soft);
    border-top:1px dashed var(--line); margin-top:18px; padding-top:10px; max-width:70ch; line-height:1.6;}
  .svg-label{font-family:ui-monospace,Consolas,monospace; font-size:11px; fill:var(--soft);}
  .svg-label.big{font-size:12.5px;}
  .svg-bad{fill:var(--bad);} .svg-good{fill:var(--good);}
  footer{margin-top:72px; padding-top:22px; border-top:1px solid var(--line);
    color:var(--soft); font-size:15px;}
  footer .term{white-space:nowrap;}
  @media (max-width:560px){
    body{font-size:16px;}
    h1{font-size:28px;} h2{font-size:21px;}
    table.toc td.k{display:none;} table.toc th:nth-child(3){display:none;}
  }
</style>
</head>
<body>
<div class="sheet">

<header>
  <div class="kicker">живой конспект · итерация 7.1 · универсализация</div>
  <h1>Инженерия систем:<br>геометрия зависимостей</h1>
  <p class="lede">Выжимка одного длинного разговора — о системах вообще, хотя примеры чаще всего из software. Это выбор модельного организма, а не предмета: когда инженерия переехала в абстрактное пространство, её эволюция ускорилась — сто лет параллельной работы тысяч людей при почти нулевой цене эксперимента. Software — дрозофила инженерии: на ней законы видны быстрее, но законы не о ней. Каждая глава начинается с вопроса, из которого она выросла, и отвечает на него парой абзацев и чертежом. Таблицы для быстрого возврата вынесены в отдельный аппендикс — сюда, в тело, попала только одна: оглавление.</p>
  <p class="lede" style="margin-top:12px;">Примеры здесь чаще всего из software, и это выбор модельного организма, а не предмет книги: когда инженерия переехала в абстрактное пространство, её эволюция ускорилась — сто лет параллельной работы тысяч людей при почти нулевой цене эксперимента. Software — дрозофила инженерии: на ней законы видны быстрее, но законы не о ней.</p>
</header>

<table class="toc">
  <caption>из чего состоит конспект</caption>
  <tr><th>Глава</th><th>Вопрос, из которого она выросла</th><th>Ключ</th></tr>
  <tr class="part-row"><td colspan="3">часть I · статика</td></tr>
  <tr><td><a href="#g1">1 · Примитивы</a></td><td class="q">почему дом, организм и backend описываются одними словами?</td><td class="k">7 примитивов</td></tr>
  <tr><td><a href="#g2">2 · Кластеры и границы</a></td><td class="q">где что ставить — и зачем дверь, если есть стены?</td><td class="k">плотно внутри; горлышко</td></tr>
  <tr><td><a href="#g3">3 · Власть, направление, потоки</a></td><td class="q">кто меняет состояние и куда всё течёт?</td><td class="k">один хозяин; без циклов</td></tr>
  <tr><td><a href="#g4">4 · Свёртка и алгебра</a></td><td class="q">как система помещается в голову?</td><td class="k">(a+b+c)=X; O(n) против O(n²)</td></tr>
  <tr class="part-row"><td colspan="3">часть II · динамика</td></tr>
  <tr><td><a href="#g5">5 · Причинность</a></td><td class="q">чем команда отличается от факта?</td><td class="k">C-стрелки и O-стрелки</td></tr>
  <tr><td><a href="#g6">6 · Время</a></td><td class="q">кто кого ждёт?</td><td class="k">цепочка против ветвления</td></tr>
  <tr class="part-row"><td colspan="3">часть III · испытание</td></tr>
  <tr><td><a href="#g7">7 · Представления</a></td><td class="q">как заставить дефект выпрыгнуть самому?</td><td class="k">смена базиса</td></tr>
  <tr><td><a href="#g8">8 · Зрелая инженерия</a></td><td class="q">мы это придумали или переоткрыли?</td><td class="k">одна геометрия, шесть отраслей</td></tr>
  <tr><td><a href="#g9">9 · Взломы</a></td><td class="q">можно ли выполнить все правила — и получить хуйню?</td><td class="k">долг мигрирует</td></tr>
  <tr><td><a href="#g10">10 · Возмущение</a></td><td class="q">относительно чего архитектура вообще хороша?</td><td class="k">bounded propagation</td></tr>
  <tr><td><a href="#g11">11 · Форма</a></td><td class="q">какая геометрия выдерживает всё сразу?</td><td class="k">иерархически модульный граф</td></tr>
  <tr class="part-row"><td colspan="3">часть IV · смысл</td></tr>
  <tr><td><a href="#g12">12 · Домены против слоёв</a></td><td class="q">почему users/, а не controllers/?</td><td class="k">скобки вдоль векторов изменений</td></tr>
  <tr><td><a href="#g13">13 · Смысл и проекция π</a></td><td class="q">где сидит смысл и чем User отличается от Controller?</td><td class="k">инвариант замены; D = S/~</td></tr>
  <tr><td><a href="#g14">14 · Происхождение смысла</a></td><td class="q">откуда смысл берётся вообще — из пикселей?</td><td class="k">смысл = машина выводов</td></tr>
  <tr><td><a href="#g15">15 · Идентичность</a></td><td class="q">что делает сущность сущностью?</td><td class="k">траектория во времени; якорь</td></tr>
</table>

<div class="parthead">часть I · статика: язык и покой</div>

<section id="g1">
  <div class="qmark">? · глава 1</div>
  <h2>Почему дом, организм и backend описываются одними словами?</h2>
  <p>Потому что архитектура сложной системы — не отраслевые правила, а <b>геометрия зависимостей</b>: как расположить части, провести между ними связи, поставить границы и направить потоки так, чтобы локальное изменение не разрушало целое. Отрасль меняет материал, геометрия остаётся.</p>
  <p>И словарь у этой геометрии на удивление короткий. <b>Узел</b> — место, где что-то происходит: комната, орган, сервис. <b>Связь</b> — возможность одного воздействовать на другое: труба, нерв, вызов. <b>Граница</b> — переход, разрешённый только определённым способом: дверь, мембрана, API. <b>Поток</b> — то, что движется: вода, кровь, данные, деньги. <b>Состояние</b> — то, что хранится во времени: склад, память, база. <b>Преобразование</b> — операция над потоком или состоянием: станок, пищеварение, функция. И <b>иерархия</b> — когда многое становится одним для уровня выше: деталь → узел → машина. Семи слов хватает, чтобы нарисовать что угодно — дальше весь разговор о том, как их расставлять.</p>
  <figure>
    <svg viewBox="0 0 720 96" role="img" aria-label="Семь примитивов">
      <circle cx="46" cy="34" r="13" fill="none" stroke="#26312B" stroke-width="2"/>
      <text x="46" y="78" text-anchor="middle" class="svg-label">узел</text>
      <line x1="120" y1="34" x2="176" y2="34" stroke="#26312B" stroke-width="2"/>
      <text x="148" y="78" text-anchor="middle" class="svg-label">связь</text>
      <rect x="220" y="18" width="52" height="32" rx="8" fill="none" stroke="#26312B" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="246" y="78" text-anchor="middle" class="svg-label">граница</text>
      <line x1="316" y1="34" x2="366" y2="34" stroke="#2E7B4F" stroke-width="2"/>
      <path d="M366 34 l-9 -5 v10 z" fill="#2E7B4F"/>
      <text x="344" y="78" text-anchor="middle" class="svg-label">поток</text>
      <rect x="412" y="20" width="40" height="28" fill="none" stroke="#26312B" stroke-width="2"/>
      <line x1="412" y1="29" x2="452" y2="29" stroke="#26312B" stroke-width="1"/>
      <line x1="412" y1="38" x2="452" y2="38" stroke="#26312B" stroke-width="1"/>
      <text x="432" y="78" text-anchor="middle" class="svg-label">состояние</text>
      <rect x="500" y="18" width="36" height="32" fill="none" stroke="#26312B" stroke-width="2"/>
      <text x="518" y="40" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="15" fill="#26312B">f</text>
      <text x="518" y="78" text-anchor="middle" class="svg-label">преобразование</text>
      <circle cx="616" cy="34" r="5" fill="#26312B"/>
      <circle cx="638" cy="34" r="5" fill="#26312B"/>
      <rect x="602" y="20" width="50" height="28" rx="6" fill="none" stroke="#26312B" stroke-width="1.4"/>
      <rect x="592" y="10" width="90" height="48" rx="8" fill="none" stroke="#26312B" stroke-width="1" stroke-dasharray="3 4"/>
      <text x="637" y="78" text-anchor="middle" class="svg-label">иерархия</text>
    </svg>
    <figcaption>Весь чертёжный язык дальше — из этих глифов.</figcaption>
  </figure>
</section>

<section id="g2">
  <div class="qmark">? · глава 2</div>
  <h2>Где что ставить — и зачем дверь, если есть стены?</h2>
  <p>Первое правило напрашивается само: то, что постоянно взаимодействует, должно стоять рядом. Кухню строят у сантехнического стояка, компоненты с интенсивным обменом не разводят через полплаты, файлы про юзера кладут в одну папку. <b>Геометрическое расстояние должно соответствовать силе взаимодействия</b> — иначе система прошита длинными связями насквозь.</p>
  <p>Но если рядом всё со всем — это уже не близость, это каша. Хорошая система собирается в <b>плотные кластеры с редкими связями между ними</b>: много взаимодействия внутри, мало наружу. Знаменитое <span class="term">high cohesion, low coupling</span> — не заповедь из учебника, а буквально геометрическое утверждение: модуль — это плотный кластер, и ничего больше.</p>
  <figure>
    <svg viewBox="0 0 720 190" role="img" aria-label="Полный граф против кластеров">
      <g stroke="#A6432D" stroke-width="1.6" fill="none">
        <line x1="80" y1="50" x2="240" y2="50"/><line x1="80" y1="50" x2="80" y2="150"/>
        <line x1="80" y1="50" x2="240" y2="150"/><line x1="240" y1="50" x2="80" y2="150"/>
        <line x1="240" y1="50" x2="240" y2="150"/><line x1="80" y1="150" x2="240" y2="150"/>
        <line x1="160" y1="24" x2="80" y2="50"/><line x1="160" y1="24" x2="240" y2="50"/>
        <line x1="160" y1="24" x2="80" y2="150"/><line x1="160" y1="24" x2="240" y2="150"/>
      </g>
      <g fill="#FBFAF7" stroke="#A6432D" stroke-width="2">
        <circle cx="160" cy="24" r="10"/><circle cx="80" cy="50" r="10"/><circle cx="240" cy="50" r="10"/>
        <circle cx="80" cy="150" r="10"/><circle cx="240" cy="150" r="10"/>
      </g>
      <text x="160" y="182" text-anchor="middle" class="svg-label big svg-bad">каждый знает всех: 5 узлов, 10 связей</text>
      <line x1="360" y1="20" x2="360" y2="170" stroke="#C9CFC6" stroke-width="1"/>
      <g stroke="#2E7B4F" stroke-width="1.6">
        <line x1="440" y1="60" x2="490" y2="100"/><line x1="440" y1="60" x2="490" y2="40"/>
        <line x1="490" y1="40" x2="490" y2="100"/>
        <line x1="610" y1="60" x2="660" y2="100"/><line x1="610" y1="100" x2="660" y2="100"/>
        <line x1="610" y1="60" x2="610" y2="100"/>
      </g>
      <line x1="502" y1="70" x2="598" y2="80" stroke="#26312B" stroke-width="2"/>
      <g fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2">
        <circle cx="440" cy="60" r="10"/><circle cx="490" cy="40" r="10"/><circle cx="490" cy="100" r="10"/>
        <circle cx="610" cy="60" r="10"/><circle cx="610" cy="100" r="10"/><circle cx="660" cy="100" r="10"/>
      </g>
      <rect x="418" y="18" width="98" height="106" rx="12" fill="none" stroke="#2E7B4F" stroke-width="1.2" stroke-dasharray="4 4"/>
      <rect x="588" y="38" width="98" height="86" rx="12" fill="none" stroke="#2E7B4F" stroke-width="1.2" stroke-dasharray="4 4"/>
      <text x="552" y="182" text-anchor="middle" class="svg-label big svg-good">плотно внутри, одна связь между</text>
    </svg>
    <figcaption><b>Разница:</b> справа снаружи виден один вход — внутренности кластера можно менять, не трогая соседей.</figcaption>
  </figure>
<p>Возьми два пространства по сто объектов. Если каждый может напрямую обратиться к каждому — это десять тысяч потенциальных отношений. Поставь между ними интерфейс — и внешнему миру стало неважно, что происходит внутри. <b>Граница сжимает пространство возможных взаимодействий</b>: не «спрятали код», а физически уменьшили число путей.</p>
  <p>Поэтому дверь, клеточная мембрана, HTTP, USB и проходная завода — один и тот же объект: <b>геометрическое горлышко</b>, несколько разрешённых точек перехода вместо произвольного контакта. И чем реже связи пересекают границы и чем меньше типов таких пересечений, тем система понятнее — не по вкусу, а по числу путей, которые надо удержать в голове.</p>
  <figure>
    <svg viewBox="0 0 720 168" role="img" aria-label="Прямые связи против горлышка">
      <g stroke="#A6432D" stroke-width="1.1" fill="none" opacity=".85">
        <line x1="70" y1="34" x2="250" y2="34"/><line x1="70" y1="34" x2="250" y2="66"/><line x1="70" y1="34" x2="250" y2="98"/><line x1="70" y1="34" x2="250" y2="130"/>
        <line x1="70" y1="66" x2="250" y2="34"/><line x1="70" y1="66" x2="250" y2="66"/><line x1="70" y1="66" x2="250" y2="98"/><line x1="70" y1="66" x2="250" y2="130"/>
        <line x1="70" y1="98" x2="250" y2="34"/><line x1="70" y1="98" x2="250" y2="66"/><line x1="70" y1="98" x2="250" y2="98"/><line x1="70" y1="98" x2="250" y2="130"/>
        <line x1="70" y1="130" x2="250" y2="34"/><line x1="70" y1="130" x2="250" y2="66"/><line x1="70" y1="130" x2="250" y2="98"/><line x1="70" y1="130" x2="250" y2="130"/>
      </g>
      <g fill="#26312B">
        <circle cx="70" cy="34" r="6"/><circle cx="70" cy="66" r="6"/><circle cx="70" cy="98" r="6"/><circle cx="70" cy="130" r="6"/>
        <circle cx="250" cy="34" r="6"/><circle cx="250" cy="66" r="6"/><circle cx="250" cy="98" r="6"/><circle cx="250" cy="130" r="6"/>
      </g>
      <text x="160" y="160" text-anchor="middle" class="svg-label big svg-bad">n·m путей</text>
      <line x1="360" y1="16" x2="360" y2="148" stroke="#C9CFC6" stroke-width="1"/>
      <g stroke="#26312B" stroke-width="1.4" fill="none">
        <line x1="440" y1="34" x2="520" y2="82"/><line x1="440" y1="66" x2="520" y2="82"/>
        <line x1="440" y1="98" x2="520" y2="82"/><line x1="440" y1="130" x2="520" y2="82"/>
        <line x1="556" y1="82" x2="636" y2="34"/><line x1="556" y1="82" x2="636" y2="66"/>
        <line x1="556" y1="82" x2="636" y2="98"/><line x1="556" y1="82" x2="636" y2="130"/>
      </g>
      <rect x="520" y="66" width="36" height="32" rx="6" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2.2"/>
      <g fill="#26312B">
        <circle cx="440" cy="34" r="6"/><circle cx="440" cy="66" r="6"/><circle cx="440" cy="98" r="6"/><circle cx="440" cy="130" r="6"/>
        <circle cx="636" cy="34" r="6"/><circle cx="636" cy="66" r="6"/><circle cx="636" cy="98" r="6"/><circle cx="636" cy="130" r="6"/>
      </g>
      <text x="538" y="160" text-anchor="middle" class="svg-label big svg-good">n + m путей через горлышко</text>
    </svg>
    <figcaption><b>Разница:</b> интерфейс — не вежливость, а сжатие: пространство путей падает с произведения до суммы.</figcaption>
  </figure>
</section>

<section id="g3">
  <div class="qmark">? · глава 3</div>
  <h2>Кто меняет состояние и куда всё течёт?</h2>
  <p>Если три агента пишут в одно состояние напрямую — у состояния несколько независимых источников истины, и инварианты держатся на честном слове. Устойчивее другое: все могут <i>просить</i> об изменении, но меняет — одна область, отвечающая за инварианты. Так работает транзакция в базе, суд в государстве, диспетчер на железной дороге. <b>У каждого важного инварианта должен быть понятный хозяин</b> — не обязательно один сервер, но единственная логическая власть.</p>
  <p>Второй вопрос той же главы — куда текут зависимости. Цикл означает: чтобы понять A, нужен B, для B нужен C, а для C — снова A; у системы исчезает точка входа. Хорошие архитектуры создают <b>направление, как гравитацию</b>: верхний уровень → домен → инфраструктура, и читаются сверху вниз, как текст. И раз уж потоки потекли — принципиально разные не смешивай: у города отдельные сети для машин, воды и электричества, у backend — команды, запросы, события и логи. Разным потокам — разные дороги; <span class="term">CQRS</span> — просто транспортная инженерия.</p>
  <figure>
    <svg viewBox="0 0 720 176" role="img" aria-label="Прямая запись против власти">
      <g stroke="#A6432D" stroke-width="1.8" fill="none">
        <path d="M60 40 L188 78"/><path d="M60 88 L188 88"/><path d="M60 136 L188 98"/>
        <path d="M188 78 l-10 -3 4 9 z" fill="#A6432D" stroke="none"/>
        <path d="M188 88 l-11 -5 v10 z" fill="#A6432D" stroke="none"/>
        <path d="M188 98 l-10 3 4 -9 z" fill="#A6432D" stroke="none"/>
      </g>
      <g fill="#FBFAF7" stroke="#26312B" stroke-width="2">
        <circle cx="60" cy="40" r="11"/><circle cx="60" cy="88" r="11"/><circle cx="60" cy="136" r="11"/>
      </g>
      <rect x="190" y="70" width="52" height="36" fill="#FBFAF7" stroke="#A6432D" stroke-width="2.2"/>
      <line x1="190" y1="82" x2="242" y2="82" stroke="#A6432D" stroke-width="1"/>
      <line x1="190" y1="94" x2="242" y2="94" stroke="#A6432D" stroke-width="1"/>
      <text x="151" y="164" text-anchor="middle" class="svg-label big svg-bad">три источника истины</text>
      <line x1="360" y1="16" x2="360" y2="156" stroke="#C9CFC6" stroke-width="1"/>
      <g stroke="#26312B" stroke-width="1.6" fill="none">
        <path d="M430 40 L520 78"/><path d="M430 88 L520 88"/><path d="M430 136 L520 98"/>
      </g>
      <rect x="522" y="66" width="44" height="44" rx="22" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2.4"/>
      <text x="544" y="93" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#2E7B4F">A</text>
      <line x1="566" y1="88" x2="628" y2="88" stroke="#2E7B4F" stroke-width="2.2"/>
      <path d="M628 88 l-10 -5 v10 z" fill="#2E7B4F"/>
      <rect x="630" y="70" width="52" height="36" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <line x1="630" y1="82" x2="682" y2="82" stroke="#26312B" stroke-width="1"/>
      <line x1="630" y1="94" x2="682" y2="94" stroke="#26312B" stroke-width="1"/>
      <g fill="#FBFAF7" stroke="#26312B" stroke-width="2">
        <circle cx="430" cy="40" r="11"/><circle cx="430" cy="88" r="11"/><circle cx="430" cy="136" r="11"/>
      </g>
      <text x="556" y="164" text-anchor="middle" class="svg-label big svg-good">просят все — меняет власть</text>
    </svg>
    <figcaption><b>Разница:</b> инварианты проверяются в одном месте; гонки исчезают не дисциплиной, а геометрией.</figcaption>
  </figure>
</section>

<section id="g4">
  <div class="qmark">? · глава 4</div>
  <h2>Как система помещается в голову — и почему сложность взрывается?</h2>
  <p>Через операцию, которая в арифметике выглядит невинно: скобки. Написать <span class="term">(a+b+c) = X</span> — значит закрыть внутренние пути группы, дать ей один выход, назвать — и получить право писать <span class="term">X + Y</span>, не вскрывая X. Никто, складывая 5 + 10, не спрашивает, что такое 10 — «пять умножить на два» или «единица десять раз»: оператору снаружи всё равно. <b>Скобка на бумаге и коробка на архитектурной диаграмме — один и тот же объект.</b> Иерархия — это скобки, расставленные рекурсивно: деталь → узел → двигатель → машина, и на каждом этаже можно забыть почти всё о нижнем.</p>
  <p>Но у свёртки есть условие честности. Коробку можно нарисовать вокруг чего угодно — а если наружу продолжают торчать <span class="term">if moduleType</span>, <span class="term">if version</span>, знание о внутренностях, — то скобки фиктивные, коробка врёт. <b>Настоящая абстракция проверяется одним: остановилась ли сложность на границе.</b> Сто тысяч строк внутри и четыре ручки наружу — свёртка состоялась; отсюда же и сила стандартных разъёмов: кирпич, контейнер, HTTP — это свёртки с предсказуемой формой соединения, их не надо изучать заново.</p>
  <figure>
    <svg viewBox="0 0 720 184" role="img" aria-label="Честная свёртка против лживой коробки">
      <g stroke="#2E7B4F" stroke-width="1.5" fill="none">
        <line x1="70" y1="52" x2="130" y2="52"/><line x1="70" y1="52" x2="100" y2="104"/>
        <line x1="130" y1="52" x2="100" y2="104"/><line x1="100" y1="104" x2="160" y2="104"/>
      </g>
      <g fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2">
        <circle cx="70" cy="52" r="9"/><circle cx="130" cy="52" r="9"/><circle cx="100" cy="104" r="9"/><circle cx="160" cy="104" r="9"/>
      </g>
      <rect x="46" y="28" width="140" height="102" rx="12" fill="none" stroke="#26312B" stroke-width="1.3" stroke-dasharray="5 4"/>
      <line x1="196" y1="79" x2="248" y2="79" stroke="#26312B" stroke-width="2"/>
      <path d="M248 79 l-10 -5 v10 z" fill="#26312B"/>
      <circle cx="286" cy="79" r="17" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2.4"/>
      <text x="286" y="84" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#2E7B4F">X</text>
      <text x="166" y="170" text-anchor="middle" class="svg-label big svg-good">подграф стянулся в вершину</text>
      <line x1="380" y1="16" x2="380" y2="164" stroke="#C9CFC6" stroke-width="1"/>
      <rect x="446" y="34" width="150" height="96" rx="10" fill="none" stroke="#26312B" stroke-width="1.6"/>
      <g fill="#FBFAF7" stroke="#26312B" stroke-width="1.8">
        <circle cx="486" cy="64" r="8"/><circle cx="546" cy="64" r="8"/><circle cx="486" cy="104" r="8"/><circle cx="546" cy="104" r="8"/>
      </g>
      <g stroke="#A6432D" stroke-width="1.7" fill="none">
        <line x1="486" y1="64" x2="646" y2="42"/><line x1="546" y1="64" x2="654" y2="70"/>
        <line x1="486" y1="104" x2="646" y2="120"/><line x1="546" y1="104" x2="654" y2="96"/>
      </g>
      <g fill="#A6432D">
        <path d="M646 42 l-10 -1 3 8 z"/><path d="M654 70 l-10 -3 1 9 z"/>
        <path d="M646 120 l-9 -6 -1 9 z"/><path d="M654 96 l-10 -1 2 8 z"/>
      </g>
      <text x="540" y="170" text-anchor="middle" class="svg-label big svg-bad">коробка врёт: внутренности торчат</text>
    </svg>
    <figcaption><b>Разница:</b> слева наружу выходит одна связь — есть право писать X+Y; справа рамка есть, абстракции нет.</figcaption>
  </figure>
<p>Потому что в системах живут две разные операции, и их легко перепутать. <b>Существование — это сложение</b>: положили рядом ещё одну вещь, объектов стало n+1, стоимость понимания выросла на единицу. <b>Связь — это умножение</b>: «каждый из пяти может говорить с каждым из десяти» — это не пятнадцать вещей, это пятьдесят пар. Объекты растут как O(n), неограниченные связи — как O(n²): при десяти компонентах это 45 возможных отношений, при сотне — почти пять тысяч, при тысяче — полмиллиона.</p>
  <p>Отсюда и ответ. Если новый компонент E подключается через шину или интерфейс — ты добавил один объект и одну связь: <span class="term">C(n+1) ≈ C(n) + c</span>, сложность аддитивна, и её рост не зависит от размера системы. Если же E обязан знать о каждом существующем — каждый твой «плюс» дистрибутивно раскрывается в умножение: <span class="term">A(B+C+D) = AB+AC+AD</span>. <b>Сложение масштабирует систему. Умножение масштабирует связи. Архитектура нужна, чтобы первое не превращалось во второе.</b></p>
  <figure>
    <svg viewBox="0 0 720 190" role="img" aria-label="Рост связей против роста объектов">
      <line x1="60" y1="150" x2="330" y2="150" stroke="#68766D" stroke-width="1.2"/>
      <line x1="60" y1="150" x2="60" y2="26" stroke="#68766D" stroke-width="1.2"/>
      <path d="M60 148 L114 145 L168 141 L222 137 L276 133 L330 129" fill="none" stroke="#2E7B4F" stroke-width="2.2"/>
      <path d="M60 149 L114 143 L168 131 L222 111 L276 83 L330 46" fill="none" stroke="#A6432D" stroke-width="2.2"/>
      <circle cx="330" cy="129" r="4" fill="#2E7B4F"/><circle cx="330" cy="46" r="4" fill="#A6432D"/>
      <text x="336" y="50" class="svg-label svg-bad">связи: n(n−1)/2</text>
      <text x="336" y="133" class="svg-label svg-good">объекты: n</text>
      <text x="60" y="170" class="svg-label">n=2</text><text x="316" y="170" class="svg-label">n=12</text>
      <line x1="470" y1="120" x2="680" y2="120" stroke="#26312B" stroke-width="3"/>
      <g stroke="#26312B" stroke-width="1.6">
        <line x1="492" y1="120" x2="492" y2="86"/><line x1="534" y1="120" x2="534" y2="86"/>
        <line x1="576" y1="120" x2="576" y2="86"/><line x1="618" y1="120" x2="618" y2="86"/>
      </g>
      <g fill="#FBFAF7" stroke="#26312B" stroke-width="2">
        <circle cx="492" cy="76" r="10"/><circle cx="534" cy="76" r="10"/><circle cx="576" cy="76" r="10"/><circle cx="618" cy="76" r="10"/>
      </g>
      <line x1="660" y1="120" x2="660" y2="52" stroke="#2E7B4F" stroke-width="2"/>
      <circle cx="660" cy="42" r="10" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2.4"/>
      <text x="660" y="46" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#2E7B4F">E</text>
      <text x="575" y="152" text-anchor="middle" class="svg-label big svg-good">шина: +1 объект, +1 связь</text>
    </svg>
    <figcaption><b>Разница:</b> зелёная линия — рост, с которым можно жить; ржавая — то, во что превращается система без границ.</figcaption>
  </figure>
</section>

<div class="parthead">часть II · динамика: причинность и время</div>

<section id="g5">
  <div class="qmark">? · глава 5</div>
  <h2>Чем команда отличается от факта?</h2>
  <p>До сих пор стрелка значила «связаны». Но у стрелок есть тип причинности, и он старше программирования: теория управления с самого начала разделяет состояние x, управляющее воздействие u и наблюдение y. Отсюда фундаментальная тройка. <b>Command</b> — попытка создать будущее: «пусть произойдёт X»; это не факт, система может её отвергнуть. <b>Event</b> — вынесенный наружу факт об уже совершившемся переходе, и он может родиться вообще без команды: <span class="term">TemperatureExceeded</span> никто не приказывал, мир просто перешёл в новое состояние. <b>Query</b> — снимок мира, не меняющий его. CQRS — не software-мода, а эта тройка, доехавшая до бэкенда.</p>
  <p>Значит, стрелки надо рисовать двумя чернилами: C-стрелка — «воздействую», O-стрелка — «узнаю». У них разная власть: <b>право наблюдать факт ≠ право изменять его источник</b>. Сто подписчиков события — это сто информационных связей и ноль властных, поэтому event-driven система выдерживает огромный fan-out без соответствующего coupling. Нервная система развела это анатомически: efferent — команды от мозга к мышцам, afferent — сведения от сенсоров обратно; ракета — так же: control к соплу, telemetry назад. И всё живое и управляемое крутит один цикл: намерение → действие → переход состояния → факт → наблюдение → новое намерение.</p>
  <figure>
    <svg viewBox="0 0 720 262" role="img" aria-label="Цикл управления: намерение, действие, состояние, факт, наблюдение">
      <defs>
        <marker id="mC" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L8 4.5 L0 9 z" fill="#26312B"/></marker>
        <marker id="mO" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L8 4.5 L0 9 z" fill="#2E7B4F"/></marker>
      </defs>
      <path d="M400 46 Q 496 58 508 108" fill="none" stroke="#26312B" stroke-width="2" marker-end="url(#mC)"/>
      <path d="M508 152 Q 496 200 434 212" fill="none" stroke="#26312B" stroke-width="2" marker-end="url(#mC)"/>
      <path d="M348 218 Q 262 214 232 172" fill="none" stroke="#2E7B4F" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#mO)"/>
      <path d="M222 118 Q 240 66 316 46" fill="none" stroke="#2E7B4F" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#mO)"/>
      <circle cx="360" cy="42" r="27" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <text x="360" y="38" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#26312B">намере-</text>
      <text x="360" y="50" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#26312B">ние</text>
      <circle cx="516" cy="130" r="24" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <text x="516" y="134" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#26312B">действие</text>
      <rect x="362" y="196" width="62" height="40" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <line x1="362" y1="209" x2="424" y2="209" stroke="#26312B" stroke-width="1"/>
      <line x1="362" y1="222" x2="424" y2="222" stroke="#26312B" stroke-width="1"/>
      <text x="393" y="252" text-anchor="middle" class="svg-label">состояние мира</text>
      <circle cx="224" cy="145" r="24" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2"/>
      <text x="224" y="149" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#2E7B4F">факт</text>
      <text x="268" y="70" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#2E7B4F">наблюдение</text>
      <g font-family="ui-monospace,Consolas,monospace" font-size="11">
        <line x1="80" y1="236" x2="122" y2="236" stroke="#26312B" stroke-width="2" marker-end="url(#mC)"/>
        <text x="130" y="240" fill="#68766D">C · воздействую (efferent, control)</text>
        <line x1="392" y1="262" x2="392" y2="262" stroke="none"/>
        <line x1="460" y1="236" x2="502" y2="236" stroke="#2E7B4F" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#mO)"/>
        <text x="510" y="240" fill="#68766D">O · узнаю (afferent, telemetry)</text>
      </g>
    </svg>
    <figcaption><b>Разница:</b> сплошные стрелки несут власть, пунктирные — только сведения. Мозг↔мышца↔сенсор, компьютер↔сопло↔датчик, actor↔state↔observer — один чертёж.</figcaption>
  </figure>
</section>

<section id="g6">
  <div class="qmark">? · глава 6</div>
  <h2>Кто кого ждёт?</h2>
  <p>Request-response — по-человечески «запрос с ожиданием ответа» — это не «две стрелки», это разрез: жизнь A распадается на до и после, A₁ → B → A₂, и B оказывается <b>внутри причинного пути A</b>. Они связаны уже не знанием, а временем: A₂ не существует, пока B не ответит — это continuation, самая тяжёлая из обычных связей. Событие — вещание — устроено наоборот: A испустил факт и свободен, а факт порождает новые причинные ветви у тех, кто слушает. Цепочка и ветвление — разные инструменты: цепочка — когда продолжение зависит от ответа, ветвление — когда мир должен узнать, а ты не обязан ждать. Оба старше софта: рефлекторная дуга — запрос с ожиданием; гормон, выброшенный в кровоток, — вещание без адресатов.</p>
  <p>Так модель достраивается до четырёх уровней: <b>существование</b> (что есть — сложение), <b>топология</b> (кто с кем может — умножение), <b>причинность</b> (кто воздействует, кто наблюдает — C/O) и <b>время</b> (кто кого ждёт — цепочка/ветвление). Первые два — статическая архитектура, вторые два — динамическая. И виден следующий объект исследования: связи неравноценны — стандартный интерфейс почти ничего не весит, синхронный запрос весит время, разделённое состояние весит всё. Нужна «масса связи» W, чтобы сложность стала суммой C = ΣC(объектов) + ΣW(связей) — из чего состоит W, пока вопрос; он лежит в карантине аппендикса.</p>
  <figure>
    <svg viewBox="0 0 720 176" role="img" aria-label="Цепочка против ветвления">
      <defs>
        <marker id="mI" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L8 4.5 L0 9 z" fill="#26312B"/></marker>
        <marker id="mG" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L8 4.5 L0 9 z" fill="#2E7B4F"/></marker>
      </defs>
      <circle cx="70" cy="70" r="20" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <text x="70" y="74" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#26312B">A₁</text>
      <line x1="92" y1="70" x2="138" y2="70" stroke="#26312B" stroke-width="2" marker-end="url(#mI)"/>
      <circle cx="164" cy="70" r="20" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <text x="164" y="74" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#26312B">B</text>
      <line x1="186" y1="70" x2="232" y2="70" stroke="#26312B" stroke-width="2" marker-end="url(#mI)"/>
      <circle cx="258" cy="70" r="20" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <text x="258" y="74" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#26312B">A₂</text>
      <path d="M70 100 v12 h188 v-12" fill="none" stroke="#A6432D" stroke-width="1.4"/>
      <text x="164" y="132" text-anchor="middle" class="svg-label svg-bad">A ждёт: B внутри его причинного пути</text>
      <text x="164" y="158" text-anchor="middle" class="svg-label big">цепочка</text>
      <line x1="360" y1="20" x2="360" y2="156" stroke="#C9CFC6" stroke-width="1"/>
      <circle cx="440" cy="70" r="20" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <text x="440" y="74" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#26312B">A</text>
      <line x1="462" y1="70" x2="502" y2="70" stroke="#26312B" stroke-width="2" marker-end="url(#mI)"/>
      <circle cx="514" cy="70" r="7" fill="#2E7B4F"/>
      <g stroke="#2E7B4F" stroke-width="1.8" stroke-dasharray="6 5" fill="none">
        <path d="M522 66 Q 570 34 618 30" marker-end="url(#mG)"/>
        <path d="M523 70 L 618 70" marker-end="url(#mG)"/>
        <path d="M522 74 Q 570 106 618 110" marker-end="url(#mG)"/>
      </g>
      <g fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2">
        <circle cx="640" cy="30" r="16"/><circle cx="640" cy="70" r="16"/><circle cx="640" cy="110" r="16"/>
      </g>
      <g font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#2E7B4F">
        <text x="640" y="34" text-anchor="middle">B</text><text x="640" y="74" text-anchor="middle">C</text><text x="640" y="114" text-anchor="middle">D</text>
      </g>
      <text x="540" y="132" text-anchor="middle" class="svg-label svg-good">A свободен: факт ветвится сам</text>
      <text x="540" y="158" text-anchor="middle" class="svg-label big">ветвление</text>
    </svg>
    <figcaption><b>Разница:</b> цепочка связывает во времени; ветвление раздаёт сведения, не раздавая ни власти, ни ожидания. Один event на сто слушателей ≠ сто синхронных зависимостей.</figcaption>
  </figure>
</section>

<div class="parthead">часть III · испытание: как форму проверяют и ломают</div>

<section id="g7">
  <div class="qmark">? · глава 7</div>
  <h2>Как заставить дефект выпрыгнуть самому?</h2>
  <p>Система и её представление — не одно и то же, и в этом рабочий инструмент. Инженер не «рисует документацию» — он <b>проецирует систему в пространство, где нужный класс ошибок становится видимым глазами</b>. Граф показывает топологию: цикл, размазанный по сорока файлам, на графе виден как петля, в которую упирается палец. Таблица показывает регулярность: она создаёт ожидание симметрии, и <b>каждая пустая клетка выпрыгивает как вопрос</b> — «у Message нельзя restore: это решение или забыли?» Отсутствие операции должно быть архитектурным фактом, а не случайностью.</p>
  <p>А матрица связей — тот же граф, повёрнутый другой стороной: на ней модульность видна буквально как картинка. Плотные блоки по диагонали, пустота между ними — готовые кандидаты на свёртку: обведи блок скобками, и матрица уровня выше станет маленькой. <b>Правильное представление — то, в котором неправильная форма выглядит неправильной.</b> Поэтому сильный инженер не ищет одну идеальную диаграмму — он вращает систему, как объект в руках, меняя базис, пока дефект не покажется сам.</p>
  <figure>
    <svg viewBox="0 0 720 200" role="img" aria-label="Блоковая матрица сворачивается в маленькую">
      <g>
        <rect x="90" y="20" width="160" height="160" fill="none" stroke="#68766D" stroke-width="1.2"/>
        <rect x="90" y="20" width="60" height="60" fill="#2E7B4F" opacity=".55"/>
        <rect x="150" y="80" width="60" height="60" fill="#2E7B4F" opacity=".55"/>
        <rect x="210" y="140" width="40" height="40" fill="#2E7B4F" opacity=".55"/>
        <rect x="170" y="34" width="9" height="9" fill="#A6432D"/>
        <rect x="118" y="104" width="9" height="9" fill="#A6432D"/>
        <rect x="224" y="64" width="9" height="9" fill="#A6432D"/>
      </g>
      <line x1="300" y1="100" x2="368" y2="100" stroke="#26312B" stroke-width="2"/>
      <path d="M368 100 l-11 -6 v12 z" fill="#26312B"/>
      <text x="334" y="88" text-anchor="middle" class="svg-label">свёртка</text>
      <g>
        <rect x="430" y="55" width="90" height="90" fill="none" stroke="#68766D" stroke-width="1.2"/>
        <line x1="460" y1="55" x2="460" y2="145" stroke="#C9CFC6" stroke-width="1"/>
        <line x1="490" y1="55" x2="490" y2="145" stroke="#C9CFC6" stroke-width="1"/>
        <line x1="430" y1="85" x2="520" y2="85" stroke="#C9CFC6" stroke-width="1"/>
        <line x1="430" y1="115" x2="520" y2="115" stroke="#C9CFC6" stroke-width="1"/>
        <rect x="462" y="57" width="26" height="26" fill="#26312B" opacity=".8"/>
        <rect x="432" y="87" width="26" height="26" fill="#26312B" opacity=".8"/>
        <rect x="492" y="117" width="26" height="26" fill="#26312B" opacity=".8"/>
      </g>
      <text x="560" y="80" class="svg-label big svg-good">3 модуля,</text>
      <text x="560" y="100" class="svg-label big svg-good">3 связи —</text>
      <text x="560" y="120" class="svg-label big">вся матрица</text>
      <text x="560" y="140" class="svg-label big">в голове</text>
      <text x="170" y="196" text-anchor="middle" class="svg-label big">блоки = модули, <tspan class="svg-bad">ржавое</tspan> = связи мимо границ</text>
    </svg>
    <figcaption><b>Разница:</b> абстракция буквально уменьшает матрицу отношений — это можно увидеть, а не только сказать.</figcaption>
  </figure>
</section>

<section id="g8">
  <div class="qmark">? · глава 8</div>
  <h2>Мы это придумали — или переоткрыли?</h2>
  <p>Переоткрыли, и это хорошая новость: геометрия сходится с инженерией, которая старше software на век. В MIT есть школа Axiomatic Design (Нам Су): первый принцип — <b>сохраняй независимость функциональных требований</b>, а связь между «что система должна делать» и «какими решениями это достигается» записывается матрицей. Диагональная матрица — тронул одно решение, изменилась одна функция; треугольная — появился порядок настройки; полная — всё влияет на всё, наше умножение в чистом виде. А таблица связей существует один в один как DSM: строки и столбцы переставляют, пока не проявятся плотные блоки — <b>скобки появляются прямо из матрицы</b>.</p>
  <p>Физика при этом делает стрелку честной. В мосту A → B означает «куда пойдёт сила»: это load path, и redundancy — не абстракция, а альтернативные пути нагрузки после повреждения элемента. Энергетики собирают microgrid из самодостаточных блоков и соединяют микрогриды в сети — свернуть, получить единицу, складывать единицы, буквально. NASA добавляет к нашим критериям группировки временной: в ракетном двигателе модули нарезают ещё и по признаку <b>«что меняется и ремонтируется вместе — живёт вместе»</b>. А в чайнике граница существует ради запрета одной-единственной связи: <span class="term">опасная энергия × человек</span>.</p>
  <p>Отсюда же ответ на «что вообще делать на system design interview». В зрелой инженерии верхнеуровневая схема <b>и должна выглядеть тривиально</b>: пять коробок и семь стрелок — это итог компрессии, а не сама работа. Работа — доказать: почему именно эти пять, почему граница здесь, что течёт по каждой стрелке, где остановится отказ, как добавить шестую. После сверки с отраслями двенадцать законов сжались в семь фундаментальных — свёртка, применённая к самому конспекту; таблица соответствия в аппендиксе.</p>
  <figure>
    <svg viewBox="0 0 720 200" role="img" aria-label="Design matrix: uncoupled, decoupled, coupled">
      <g font-family="ui-monospace,Consolas,monospace" font-size="11">
        <g>
          <rect x="70" y="34" width="104" height="104" fill="none" stroke="#68766D" stroke-width="1.2"/>
          <line x1="96" y1="34" x2="96" y2="138" stroke="#C9CFC6"/><line x1="122" y1="34" x2="122" y2="138" stroke="#C9CFC6"/><line x1="148" y1="34" x2="148" y2="138" stroke="#C9CFC6"/>
          <line x1="70" y1="60" x2="174" y2="60" stroke="#C9CFC6"/><line x1="70" y1="86" x2="174" y2="86" stroke="#C9CFC6"/><line x1="70" y1="112" x2="174" y2="112" stroke="#C9CFC6"/>
          <rect x="72" y="36" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <rect x="98" y="62" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <rect x="124" y="88" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <rect x="150" y="114" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <text x="122" y="162" text-anchor="middle" class="svg-label big svg-good">uncoupled</text>
          <text x="122" y="180" text-anchor="middle" class="svg-label">одно решение — одна функция</text>
        </g>
        <g>
          <rect x="300" y="34" width="104" height="104" fill="none" stroke="#68766D" stroke-width="1.2"/>
          <line x1="326" y1="34" x2="326" y2="138" stroke="#C9CFC6"/><line x1="352" y1="34" x2="352" y2="138" stroke="#C9CFC6"/><line x1="378" y1="34" x2="378" y2="138" stroke="#C9CFC6"/>
          <line x1="300" y1="60" x2="404" y2="60" stroke="#C9CFC6"/><line x1="300" y1="86" x2="404" y2="86" stroke="#C9CFC6"/><line x1="300" y1="112" x2="404" y2="112" stroke="#C9CFC6"/>
          <rect x="302" y="36" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <rect x="302" y="62" width="22" height="22" fill="#26312B" opacity=".45"/><rect x="328" y="62" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <rect x="302" y="88" width="22" height="22" fill="#26312B" opacity=".45"/><rect x="328" y="88" width="22" height="22" fill="#26312B" opacity=".45"/><rect x="354" y="88" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <rect x="302" y="114" width="22" height="22" fill="#26312B" opacity=".45"/><rect x="328" y="114" width="22" height="22" fill="#26312B" opacity=".45"/><rect x="354" y="114" width="22" height="22" fill="#26312B" opacity=".45"/><rect x="380" y="114" width="22" height="22" fill="#2E7B4F" opacity=".7"/>
          <text x="352" y="162" text-anchor="middle" class="svg-label big">decoupled</text>
          <text x="352" y="180" text-anchor="middle" class="svg-label">управляемо, но есть порядок</text>
        </g>
        <g>
          <rect x="530" y="34" width="104" height="104" fill="none" stroke="#68766D" stroke-width="1.2"/>
          <g fill="#A6432D" opacity=".65">
            <rect x="532" y="36" width="22" height="22"/><rect x="558" y="36" width="22" height="22"/><rect x="584" y="36" width="22" height="22"/><rect x="610" y="36" width="22" height="22"/>
            <rect x="532" y="62" width="22" height="22"/><rect x="558" y="62" width="22" height="22"/><rect x="584" y="62" width="22" height="22"/><rect x="610" y="62" width="22" height="22"/>
            <rect x="532" y="88" width="22" height="22"/><rect x="558" y="88" width="22" height="22"/><rect x="584" y="88" width="22" height="22"/><rect x="610" y="88" width="22" height="22"/>
            <rect x="532" y="114" width="22" height="22"/><rect x="558" y="114" width="22" height="22"/><rect x="584" y="114" width="22" height="22"/><rect x="610" y="114" width="22" height="22"/>
          </g>
          <text x="582" y="162" text-anchor="middle" class="svg-label big svg-bad">coupled</text>
          <text x="582" y="180" text-anchor="middle" class="svg-label">всё влияет на всё</text>
        </g>
      </g>
    </svg>
    <figcaption><b>Разница:</b> матрица «функции × решения» из Axiomatic Design — трогаешь одно решение и смотришь, сколько функций дрогнуло. Скобки можно ставить, пока матрица не стала плотной.</figcaption>
  </figure>
</section>

<section id="g9">
  <div class="qmark">? · глава 9</div>
  <h2>Можно ли выполнить все правила — и получить хуйню?</h2>
  <p>Можно, и даже без злого умысла — достаточно исполнять букву. Цепочка из тридцати компонентов: ни одного цикла, у каждого ровно один интерфейс, coupling идеален — а одно действие проходит тридцать станций. Связей мало, но <b>длина причинного пути чудовищна: количество связей — не вся геометрия</b>. Монолит-вселенная: правило «группируй связанное» без ограничителя в пределе кладёт весь бизнес в одну коробку — cohesion максимальна, но скобки не уничтожили триста тысяч внутренних объектов: снаружи одна единица, внутри всё та же вселенная, и кто-то обязан её поддерживать. Интерфейс из одного метода <span class="term">execute(anything)</span> — самая маленькая поверхность в мире, вся сложность переехала в семантику <span class="term">any</span>: <b>маленькая поверхность интерфейса ≠ маленькая семантическая поверхность</b>.</p>
  <p>Самый коварный взлом — скрытые связи. Два прекрасных независимых сервиса над одной базой: на диаграмме они не знают друг о друге, в реальности делят схему, транзакции, миграции, деплой — и падают от одного отказа. Связь возникает не стрелкой, а общим основанием: база, часы, файловая система, конфигурация, команда людей, физическое место, источник энергии. <b>Граф прямых вызовов — далеко не полный граф системы.</b> Тот же трюк проделывают события: убрали прямые вызовы, producer никого не знает — а причинность превратилась в лес «X порождает Y порождает Z», и структурный coupling просто перекрасился в каузальный.</p>
  <p>Общий закон всех взломов один: <b>архитектурный долг при рефакторинге геометрии часто не исчезает — он мигрирует из одного пространства связности в другое</b>. Из вызовов — в события, из сервисов — в базу, из API — в параметры, из циклов — в длину цепочки. И взломы эти не цеховые: монолит-вселенная — это министерство всего на свете; скрытое основание — два «независимых» завода на одной подстанции, останавливающиеся вместе; а правила, исполненные буквально при мёртвой сути, — любая бюрократия, парализованная собственным регламентом. Полный каталог взломов лежит в аппендиксе и читается как инструкция «как наебать заказчика, не нарушив ни одного пункта ТЗ».</p>
  <figure>
    <svg viewBox="0 0 720 190" role="img" aria-label="Скрытая связь через общую базу">
      <rect x="120" y="28" width="150" height="52" rx="8" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2.2"/>
      <text x="195" y="59" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#26312B">Users</text>
      <rect x="450" y="28" width="150" height="52" rx="8" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2.2"/>
      <text x="525" y="59" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#26312B">Orders</text>
      <line x1="195" y1="80" x2="330" y2="128" stroke="#26312B" stroke-width="2"/>
      <line x1="525" y1="80" x2="390" y2="128" stroke="#26312B" stroke-width="2"/>
      <rect x="300" y="126" width="120" height="46" rx="6" fill="#FBFAF7" stroke="#26312B" stroke-width="2"/>
      <line x1="300" y1="141" x2="420" y2="141" stroke="#26312B" stroke-width="1"/>
      <line x1="300" y1="156" x2="420" y2="156" stroke="#26312B" stroke-width="1"/>
      <text x="360" y="186" text-anchor="middle" class="svg-label">одна база · одна схема · один деплой</text>
      <path d="M270 42 Q 360 -8 450 42" fill="none" stroke="#A6432D" stroke-width="2" stroke-dasharray="6 5"/>
      <text x="360" y="16" text-anchor="middle" class="svg-label big svg-bad">скрытая связь: A ↔ B без единой стрелки</text>
    </svg>
    <figcaption><b>Разница</b> между диаграммой и системой: связь через общее основание не рисуется — и потому не лечится. Коробки независимы, реальность — нет.</figcaption>
  </figure>
</section>

<section id="g10">
  <div class="qmark">? · глава 10</div>
  <h2>Относительно чего архитектура вообще хороша?</h2>
  <p>Все взломы вскрывают одну и ту же дыру: мы описывали систему в покое, а архитектура существует потому, что систему будут <b>использовать, менять, нагружать и ломать</b>. Две одинаково красивые схемы: первая переживает десять лет изменений безболезненно, вторая требует вскрывать все коробки под каждую фичу — статический граф их не различает. Качество формы проявляется только под возмущением. Тест: внеси маленькое δ — «добавить редактирование сообщения», новый тип нагрузки, отказ одного узла — и посмотри, какую часть системы пришлось втянуть в последствия. У плохой архитектуры есть <b>коэффициент усиления: маленькая причина → огромная область последствий</b>.</p>
  <p>Ты назвал это resilient — и почти попал, но resilience пахнет только отказами, а нас интересуют ещё фичи, нагрузка и замена реализации. Точнее — <b>bounded propagation, ограниченность распространения</b>: локальное воздействие ⇒ локальные последствия, причём рекурсивно — ошибка функции гаснет в компоненте, компонента — в модуле, модуля — в подсистеме, и то же самое с изменениями. Тогда всё предыдущее встаёт на место: coupling, циклы, границы, события — не самоценности, а <b>средства уменьшить коэффициент распространения</b>. Целевая функция архитектуры, к которой шёл весь конспект: минимизировать распространение последствий при сохранении требуемого поведения системы.</p>
  <figure>
    <svg viewBox="0 0 720 196" role="img" aria-label="Возмущение без границ и с границами">
      <g fill="#68766D" opacity=".55">
        <circle cx="80" cy="50" r="4"/><circle cx="130" cy="44" r="4"/><circle cx="180" cy="52" r="4"/><circle cx="238" cy="46" r="4"/><circle cx="288" cy="54" r="4"/>
        <circle cx="76" cy="102" r="4"/><circle cx="128" cy="96" r="4"/><circle cx="234" cy="100" r="4"/><circle cx="286" cy="106" r="4"/>
        <circle cx="84" cy="152" r="4"/><circle cx="134" cy="148" r="4"/><circle cx="184" cy="154" r="4"/><circle cx="240" cy="150" r="4"/><circle cx="290" cy="156" r="4"/>
      </g>
      <circle cx="181" cy="100" r="6" fill="#A6432D"/>
      <g fill="none" stroke="#A6432D" stroke-width="1.6">
        <circle cx="181" cy="100" r="24" opacity=".9"/>
        <circle cx="181" cy="100" r="52" opacity=".6"/>
        <circle cx="181" cy="100" r="82" opacity=".35"/>
      </g>
      <text x="184" y="190" text-anchor="middle" class="svg-label big svg-bad">δ прокатывается по всей системе</text>
      <line x1="368" y1="18" x2="368" y2="176" stroke="#C9CFC6" stroke-width="1"/>
      <g fill="none" stroke="#68766D" stroke-width="1.2" stroke-dasharray="4 4">
        <rect x="420" y="34" width="122" height="120" rx="10"/>
        <rect x="562" y="34" width="122" height="120" rx="10"/>
      </g>
      <g fill="#68766D" opacity=".55">
        <circle cx="452" cy="66" r="4"/><circle cx="506" cy="60" r="4"/><circle cx="452" cy="130" r="4"/><circle cx="506" cy="124" r="4"/>
        <circle cx="596" cy="66" r="4"/><circle cx="648" cy="60" r="4"/><circle cx="596" cy="130" r="4"/><circle cx="648" cy="124" r="4"/>
      </g>
      <circle cx="480" cy="96" r="6" fill="#A6432D"/>
      <circle cx="480" cy="96" r="24" fill="none" stroke="#A6432D" stroke-width="1.6" opacity=".9"/>
      <path d="M542 34 v120" stroke="#2E7B4F" stroke-width="3.5"/>
      <text x="552" y="190" text-anchor="middle" class="svg-label big svg-good">волна гаснет на границе модуля</text>
    </svg>
    <figcaption><b>Разница:</b> одна и та же δ — вопрос лишь в том, где ей позволено закончиться. Impact(δ) и есть мера архитектуры.</figcaption>
  </figure>
<p>Тест на форму системы: обведи область, которую пришлось менять ради одной идеи. Если добавление платёжки трогает контроллер, заказы, базу, фронт и аналитику — форма кода не совпала с формой задачи, изменение размазалось линией через весь проект. Хорошая архитектура <b>локализует вероятные изменения</b>: новая платёжная система — это папка внутри Payment, компактное пятно.</p>
  <p>То же правило, отражённое в тёмную сторону: корабль делят на герметичные отсеки не потому, что вода никогда не попадёт внутрь, а чтобы пробоина осталась пробоиной, а не судьбой. Автоматы в электросети, изоляция процессов, транзакции — всё это <b>границы распространения ошибки</b>. Архитектура определяет не только путь нормальной работы — она определяет геометрию катастрофы, и вопрос не «случится ли отказ», а «где он остановится».</p>
  <figure>
    <svg viewBox="0 0 720 150" role="img" aria-label="Пятно против линии и отсеки">
      <rect x="50" y="30" width="270" height="84" rx="6" fill="none" stroke="#68766D" stroke-width="1.3"/>
      <line x1="60" y1="72" x2="310" y2="72" stroke="#A6432D" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <rect x="236" y="40" width="56" height="30" rx="4" fill="#2E7B4F" opacity=".28"/>
      <rect x="244" y="46" width="40" height="18" rx="3" fill="#2E7B4F" opacity=".6"/>
      <text x="185" y="136" text-anchor="middle" class="svg-label big">изменение: <tspan class="svg-bad">линия через проект</tspan> / <tspan class="svg-good">пятно</tspan></text>
      <line x1="380" y1="16" x2="380" y2="130" stroke="#C9CFC6" stroke-width="1"/>
      <path d="M440 60 h240 l-24 46 h-192 z" fill="none" stroke="#26312B" stroke-width="2"/>
      <line x1="500" y1="60" x2="500" y2="106" stroke="#26312B" stroke-width="1.6"/>
      <line x1="560" y1="60" x2="560" y2="106" stroke="#26312B" stroke-width="1.6"/>
      <line x1="620" y1="60" x2="620" y2="106" stroke="#26312B" stroke-width="1.6"/>
      <path d="M442 62 h56 l0 42 h-40 z" fill="#A6432D" opacity=".4"/>
      <text x="470" y="88" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#A6432D">✕</text>
      <text x="560" y="136" text-anchor="middle" class="svg-label big svg-good">затоплен один отсек, не корабль</text>
    </svg>
    <figcaption><b>Разница:</b> границы чертятся до ошибки — чтобы у неё было где закончиться.</figcaption>
  </figure>
</section>

<section id="g11">
  <div class="qmark">? · глава 11</div>
  <h2>Какая геометрия выдерживает всё сразу?</h2>
  <p>Мы хотим одновременно три вещи — <b>мало связей, короткие пути, малый fan-out</b> — и они конфликтуют. Цепочка экономит связи (n−1) и убивает длину пути (~n). Полный граф даёт путь в один шаг и взрывает связи (n²/2). Звезда экономит и то и другое — но рождает бога-хаба со степенью n−1, обязанного знать всё. Единственный компромисс, где ничего не взрывается, — <b>дерево с ограниченным ветвлением</b>: связей по-прежнему n−1, fan-out ограничен фактором b, глубина логарифмическая. Твоё «от 2 до 21» — не магическое число, а гипотеза ограниченного branching factor: открыл Backend, увидел 57 равноправных сущностей — первый вопрос «<b>где потерян уровень?</b>». Абстракция появляется не папкой, а когда куча вещей получает новое осмысленное имя.</p>
  <p>Две оговорки делают форму честной. Скобки сокращают когнитивный путь, но не каузальный: [A B] → [C D] → [E F] читается как три шага, а запрос всё ещё идёт шесть — <b>иерархия представления ≠ цепочка исполнения</b>, диаграмма может быть деревом, пока runtime внутри — DAG. И красота обязана быть рекурсивной: <b>архитектурные свойства должны сохраняться при раскрытии скобок</b> — открыл модуль, а там снова ограниченное число осмысленных единиц, и так вплоть до тела функции: validate → resolve → apply → persist. Причём логическая архитектура и её физическая проекция не обязаны совпадать — файловая система бывает беднее структуры, которую несёт¹.</p>
  <p>Итоговая форма — не дерево и не сеть: <b>иерархически модульный граф — дерево скобок + плотность внутри модулей + немного осмысленных дальних связей</b>. Живое доказательство ты предъявил сам: мозг — не трёхметровая цепочка нейронов и не «каждый с каждым»; сети мозга устроены как модули в модулях — плотная локальная кластеризация плюс редкие длинные связи, дающие короткие пути. Форма, к которой мы шли выводом, уже построена эволюцией. И определение архитектуры теперь читается целиком: <b>рекурсивное разбиение системы на ограниченное число осмысленных единиц, где связи локальны, пути коротки, а воздействие на единицу имеет ограниченное распространение</b>.</p>
  <figure>
    <svg viewBox="0 0 720 210" role="img" aria-label="Четыре крайние геометрии">
      <g font-family="ui-monospace,Consolas,monospace" font-size="10.5">
        <g stroke="#26312B" stroke-width="1.6" fill="none">
          <line x1="34" y1="70" x2="150" y2="70"/>
        </g>
        <g fill="#FBFAF7" stroke="#26312B" stroke-width="2">
          <circle cx="34" cy="70" r="7"/><circle cx="63" cy="70" r="7"/><circle cx="92" cy="70" r="7"/><circle cx="121" cy="70" r="7"/><circle cx="150" cy="70" r="7"/>
        </g>
        <text x="92" y="128" text-anchor="middle" class="svg-label big">цепочка</text>
        <text x="92" y="148" text-anchor="middle" class="svg-label">E=n−1 · <tspan fill="#A6432D">D~n</tspan> · Δ=2</text>
        <g stroke="#A6432D" stroke-width="1.3" fill="none">
          <line x1="238" y1="42" x2="298" y2="42"/><line x1="238" y1="42" x2="222" y2="96"/><line x1="238" y1="42" x2="314" y2="96"/><line x1="238" y1="42" x2="268" y2="128"/>
          <line x1="298" y1="42" x2="222" y2="96"/><line x1="298" y1="42" x2="314" y2="96"/><line x1="298" y1="42" x2="268" y2="128"/>
          <line x1="222" y1="96" x2="314" y2="96"/><line x1="222" y1="96" x2="268" y2="128"/><line x1="314" y1="96" x2="268" y2="128"/>
        </g>
        <g fill="#FBFAF7" stroke="#A6432D" stroke-width="2">
          <circle cx="238" cy="42" r="7"/><circle cx="298" cy="42" r="7"/><circle cx="222" cy="96" r="7"/><circle cx="314" cy="96" r="7"/><circle cx="268" cy="128" r="7"/>
        </g>
        <text x="268" y="158" text-anchor="middle" class="svg-label big">полный</text>
        <text x="268" y="178" text-anchor="middle" class="svg-label">D=1 · <tspan fill="#A6432D">E~n²/2</tspan></text>
        <g stroke="#26312B" stroke-width="1.5" fill="none">
          <line x1="440" y1="84" x2="440" y2="34"/><line x1="440" y1="84" x2="392" y2="66"/><line x1="440" y1="84" x2="488" y2="66"/><line x1="440" y1="84" x2="400" y2="122"/><line x1="440" y1="84" x2="480" y2="122"/>
        </g>
        <circle cx="440" cy="84" r="10" fill="#FBFAF7" stroke="#A6432D" stroke-width="2.4"/>
        <g fill="#FBFAF7" stroke="#26312B" stroke-width="2">
          <circle cx="440" cy="34" r="7"/><circle cx="392" cy="66" r="7"/><circle cx="488" cy="66" r="7"/><circle cx="400" cy="122" r="7"/><circle cx="480" cy="122" r="7"/>
        </g>
        <text x="440" y="158" text-anchor="middle" class="svg-label big">звезда</text>
        <text x="440" y="178" text-anchor="middle" class="svg-label">D≤2 · <tspan fill="#A6432D">Δ(хаб)=n−1</tspan></text>
        <g stroke="#2E7B4F" stroke-width="1.5" fill="none">
          <line x1="614" y1="36" x2="566" y2="80"/><line x1="614" y1="36" x2="614" y2="80"/><line x1="614" y1="36" x2="662" y2="80"/>
          <line x1="566" y1="80" x2="550" y2="122"/><line x1="566" y1="80" x2="582" y2="122"/>
          <line x1="614" y1="80" x2="614" y2="122"/>
          <line x1="662" y1="80" x2="646" y2="122"/><line x1="662" y1="80" x2="678" y2="122"/>
        </g>
        <g fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2">
          <circle cx="614" cy="36" r="7"/><circle cx="566" cy="80" r="7"/><circle cx="614" cy="80" r="7"/><circle cx="662" cy="80" r="7"/>
          <circle cx="550" cy="122" r="6"/><circle cx="582" cy="122" r="6"/><circle cx="614" cy="122" r="6"/><circle cx="646" cy="122" r="6"/><circle cx="678" cy="122" r="6"/>
        </g>
        <text x="614" y="158" text-anchor="middle" class="svg-label big svg-good">дерево (b ограничен)</text>
        <text x="614" y="178" text-anchor="middle" class="svg-label">E=n−1 · D~log n · Δ≤b</text>
      </g>
    </svg>
    <figcaption><b>Разница:</b> у каждой крайней формы взрывается ровно один параметр. Дерево с ограниченным ветвлением — единственная, где не взрывается ничего; добавь немного дальних связей — получишь small-world, форму мозга.</figcaption>
  </figure>
  <p class="footnote">¹ Цеховой пример: в Go «директория = пакет», поэтому промежуточный уровень скобок кодируют префиксами имён файлов — как в библиотеке netlink: link_linux.go, route_linux.go. Логическая скобка есть, физической папки нет.</p>
</section>

<div class="parthead">часть IV · смысл: где ставить скобки и почему</div>

<section id="g12">
  <div class="qmark">? · глава 12</div>
  <h2>Почему users/, а не controllers/?</h2>
  <p>Потому что «похожи» и «связаны» — не одно и то же. UserRepository и MessageRepository похожи — оба репозитории — но друг от друга почти ничего не хотят; а UserService и UserRepository связаны насмерть. Слоистая архитектура группирует по вопросу «какого типа эта деталь?», доменная — «частью какого механизма она является?». Это как организовать автомобиль складом: все винты / все трубки / все провода — для магазина запчастей годится, для понимания работающей машины нужны двигатель / тормоза / рулевое. Нарисуй матрицу «кто меняется вместе» — и блоки лягут вертикально: User-кластер, Message-кластер. <b>Слои ставят скобки поперёк настоящих кластеров.</b></p>
  <p>Решающий довод — геометрия изменений. Бизнес приходит со словами «изменить Users», «добавить Billing» — и никогда со словами «сегодня делаем фичу „немного поменять все validators как класс“». Изменения приходят из пространства смысла, поэтому δ(User) в доменной структуре — пятно в одной папке, в слоистой — линия через пять. Закон, возможно центральный: <b>границы архитектуры должны быть примерно ортогональны главным векторам изменений</b> — частое изменение идёт внутри модуля, а не поперёк модулей. Это буквально выбор системы координат вдоль вытянутого облака данных, а не поперёк него.</p>
  <p>И тест против «а я так вижу» — без спора вкусами. Берёшь четыре вероятных изменения: восстановить пользователя, сделать сообщение immutable, поменять политику возврата, заменить email-провайдера. Для каждой архитектуры отмечаешь, какие модули пришлось открыть, — получается change matrix: доменная даёт почти диагональ, слоистая — плотную матрицу. <b>Ты выбрал неправильные скобки, если типичное изменение постоянно режет их поперёк.</b> Две оговорки: внешние системы — Email, Stripe — честно получают отдельные скобки, потому что у них собственная причина изменения (провайдер, лимиты, retry — свой lifecycle); а hexagonal доменам не конкурент: домены отвечают «где стоят скобки», hexagonal — «в каком направлении разрешены стрелки сквозь них». И твоя арифметическая ассоциация закрывает картину: слоистая структура — это разложить все числа на простые множители и танцевать вокруг двоек и троек; controllers и repositories — простые множители реализации, users и payments — сами числа. <b>Складывать надо числа, а не их факторизации.</b></p>
  <figure>
    <svg viewBox="0 0 720 216" role="img" aria-label="Скобки вдоль кластеров против скобок поперёк">
      <g font-family="ui-monospace,Consolas,monospace" font-size="10">
        <g stroke="#68766D" stroke-width="1.2" fill="none">
          <line x1="66" y1="66" x2="118" y2="66"/><line x1="118" y1="66" x2="170" y2="66"/><line x1="170" y1="66" x2="222" y2="66"/>
          <line x1="66" y1="128" x2="118" y2="128"/><line x1="118" y1="128" x2="170" y2="128"/><line x1="170" y1="128" x2="222" y2="128"/>
        </g>
        <rect x="48" y="46" width="192" height="40" rx="10" fill="none" stroke="#2E7B4F" stroke-width="2.2"/>
        <rect x="48" y="108" width="192" height="40" rx="10" fill="none" stroke="#2E7B4F" stroke-width="2.2"/>
        <g fill="#FBFAF7" stroke="#26312B" stroke-width="1.8">
          <circle cx="66" cy="66" r="8"/><circle cx="118" cy="66" r="8"/><circle cx="170" cy="66" r="8"/><circle cx="222" cy="66" r="8"/>
          <circle cx="66" cy="128" r="8"/><circle cx="118" cy="128" r="8"/><circle cx="170" cy="128" r="8"/><circle cx="222" cy="128" r="8"/>
        </g>
        <text x="252" y="70" class="svg-label svg-good">USER</text>
        <text x="252" y="132" class="svg-label svg-good">MESSAGE</text>
        <text x="144" y="176" text-anchor="middle" class="svg-label big svg-good">скобки вдоль связей</text>
        <line x1="360" y1="20" x2="360" y2="196" stroke="#C9CFC6" stroke-width="1"/>
        <g stroke="#68766D" stroke-width="1.2" fill="none">
          <line x1="430" y1="66" x2="482" y2="66"/><line x1="482" y1="66" x2="534" y2="66"/><line x1="534" y1="66" x2="586" y2="66"/>
          <line x1="430" y1="128" x2="482" y2="128"/><line x1="482" y1="128" x2="534" y2="128"/><line x1="534" y1="128" x2="586" y2="128"/>
        </g>
        <g fill="none" stroke="#A6432D" stroke-width="2">
          <rect x="412" y="42" width="38" height="112" rx="8"/>
          <rect x="464" y="42" width="38" height="112" rx="8"/>
          <rect x="516" y="42" width="38" height="112" rx="8"/>
          <rect x="568" y="42" width="38" height="112" rx="8"/>
        </g>
        <g fill="#FBFAF7" stroke="#26312B" stroke-width="1.8">
          <circle cx="430" cy="66" r="8"/><circle cx="482" cy="66" r="8"/><circle cx="534" cy="66" r="8"/><circle cx="586" cy="66" r="8"/>
          <circle cx="430" cy="128" r="8"/><circle cx="482" cy="128" r="8"/><circle cx="534" cy="128" r="8"/><circle cx="586" cy="128" r="8"/>
        </g>
        <g fill="#A6432D">
          <text x="431" y="34" text-anchor="middle">ctrl</text><text x="483" y="34" text-anchor="middle">svc</text><text x="535" y="34" text-anchor="middle">val</text><text x="587" y="34" text-anchor="middle">repo</text>
        </g>
        <text x="509" y="176" text-anchor="middle" class="svg-label big svg-bad">скобки поперёк связей</text>
      </g>
    </svg>
    <figcaption><b>Разница:</b> одни и те же восемь деталей и одни и те же связи. Слева границы ничего не режут; справа каждая связь пересекает границу — и каждое изменение будет пересекать её вместе с ней.</figcaption>
  </figure>
</section>

<section id="g13">
  <div class="qmark">? · глава 13</div>
  <h2>Где сидит смысл — и какова его математика?</h2>
  <p>Смысл не лежит внутри конструкции. Дай неизвестную машину: A → B → C, вниз D — и B может оказаться насосом, валидатором, механизмом оплаты или памятью: <b>сам граф значения не содержит</b>. Значение появляется из отношения системы к внешнему миру — что входит, что она обязана сделать, что мир различает как результат. (Тот же ход, что с заземлением смысла вообще: значение не в структуре, а в контакте структуры с миром.) Отсюда рабочий критерий: <b>смысл — то, что обязано сохраниться при замене реализации</b>. Перепиши магазин с PostgreSQL на Dynamo, с REST на очереди — утверждение «этот пользователь оплатил этот заказ» останется осмысленным; утверждение «этот Repository передал DTO этому Controller» исчезнет вместе со старым кодом.</p>
  <p>Отсюда две онтологии. Problem: User, Message, Payment — язык ответа на «зачем система существует». Solution: Controller, Queue, Cache — язык самой машины. Архитектура портится, когда solution-онтология начинает определять верхний уровень. Но смысл относителен к границе системы: в библиотеке сортировки нет User — её смысл это ordered sequence и comparison; а на GitHub Repository — стопроцентный домен. <b>Роль относительно мира решает, не слово.</b> Быстрый тест — удаление: убери Repository — система представима; убери User — «кому принадлежат сообщения? кто платит?» — задача рассыпалась. Реализацию можно заменить; смысл нельзя удалить, не поменяв задачу.</p>
  <p>Поэтому смысл чужой системы восстановим даже без автора — из поведения: какие состояния она различает, какие преобразования позволяет, что сохраняет идентичность сквозь них, какие инварианты защищает, какие различия важны внешнему актору. И это срабатывает на реальных чужих системах: нередко смысл всё время лежал на виду — плоским рядом доменных имён, которые представление просто плохо визуализирует¹. Вся лестница целиком — на чертеже: чем ниже уровень, тем больше на нём можно заменить, не трогая верх.</p>
  <figure>
    <svg viewBox="0 0 720 232" role="img" aria-label="Лестница онтологий">
      <g font-family="ui-monospace,Consolas,monospace" font-size="11.5">
        <rect x="150" y="18" width="330" height="32" rx="6" fill="none" stroke="#26312B" stroke-width="1.6"/>
        <text x="166" y="38" fill="#26312B">МИР · значимые различия</text>
        <rect x="150" y="58" width="330" height="32" rx="6" fill="none" stroke="#2E7B4F" stroke-width="2.2"/>
        <text x="166" y="78" fill="#2E7B4F">ДОМЕН · User, Message, Payment</text>
        <rect x="150" y="98" width="330" height="32" rx="6" fill="none" stroke="#2E7B4F" stroke-width="1.4"/>
        <text x="166" y="118" fill="#26312B">ПОВЕДЕНИЕ · SendMessage, Pay</text>
        <rect x="150" y="138" width="330" height="32" rx="6" fill="none" stroke="#68766D" stroke-width="1.4"/>
        <text x="166" y="158" fill="#68766D">РЕАЛИЗАЦИЯ · Controller, Repository</text>
        <rect x="150" y="178" width="330" height="32" rx="6" fill="none" stroke="#68766D" stroke-width="1.2" stroke-dasharray="5 4"/>
        <text x="166" y="198" fill="#68766D">МЕХАНИЗМ · HTTP, PostgreSQL, NATS</text>
        <line x1="540" y1="30" x2="540" y2="196" stroke="#A6432D" stroke-width="1.8"/>
        <path d="M540 200 l-5 -10 h10 z" fill="#A6432D"/>
        <text x="556" y="96" class="svg-label svg-bad">заменимость</text>
        <text x="556" y="112" class="svg-label svg-bad">растёт вниз</text>
        <line x1="100" y1="198" x2="100" y2="34" stroke="#2E7B4F" stroke-width="1.8"/>
        <path d="M100 30 l-5 10 h10 z" fill="#2E7B4F"/>
        <text x="30" y="108" class="svg-label svg-good">смысл</text>
        <text x="30" y="124" class="svg-label svg-good">вверху</text>
      </g>
    </svg>
    <figcaption><b>Разница</b> между этажами: переписать можно всё под доменом — и остаться «той же системой». Repository существует, потому что нужно хранить User; не наоборот.</figcaption>
  </figure>
<p>Ничем — пока не задана проекция; и это освобождающий ответ. Полное состояние работающей машины S — гигантская точка, куда входит всё: users и messages, но и mutexes, кэш, номера тредов. Введи эквивалентность: s₁ ~ s₂, если никакой допустимой последовательностью внешних действий разницу между ними не обнаружить, — и схлопни классы: <span class="term">D = S / ~</span>. D — пространство доменного состояния. Смена Message.status: sent → deleted переводит систему в другой класс; замена ControllerV1 → ControllerV2 оставляет в том же. <b>Координата доменна, если её изменение сдвигает π(s); реализационна — если может меняться при неподвижном π(s).</b> Слово не решает ничего: построй платформу управления контроллерами — и Controller станет доменом, потому что теперь его различает внешний актор.</p>
  <p>Отсюда рассыпаются ложные тесты. Сохранение в базе — не критерий: запиши mutex_id в PostgreSQL — доменом он не станет; а AccountBalance может нигде не храниться и вычисляться из транзакций — но он домен, потому что balance = 542 и balance = 0 дают <b>разные множества допустимых будущих</b>: одну покупку совершить можно, другую нельзя. Настоящий тест — будущее: доменное состояние — это минимум, который надо помнить, чтобы правильно определить, что системе позволено дальше; достаточная статистика прошлого для смыслового завтра. И твоя многомерная фигура встаёт на место: понятие — это область допустимых состояний M_valid ⊆ ID × Sender × Content × Status плюс преобразования этой области: Send: draft → sent, Read: delivered → read.</p>
  <p>Финальный поворот: даже User — не первичная истина, а удобная координата. Мы смотрим на пространство смысловых различий D и ищем устойчивые, почти независимые оси, которыми его удобно факторизовать: D ≈ User × Message × Payment — и там, где связи между осями редки, скобки ставятся сами; внутри Message — снова: Identity × Content × Delivery. Рекурсивная семантическая декомпозиция. Определение целиком: <b>домен — пространство различий состояний, которые система обязана сохранять, потому что они меняют множество её допустимых будущих; доменное понятие — координата или область этого пространства, которой удобно дать имя; реализация — степени свободы машины, которые можно менять, не сдвигая систему в этом пространстве</b>. Вот откуда берётся users/ на верхнем уровне — оттуда же, откуда B-дерево в индексах баз: не с небес, а из геометрии.</p>
  <figure>
    <svg viewBox="0 0 720 210" role="img" aria-label="Проекция машинных состояний в доменные">
      <g font-family="ui-monospace,Consolas,monospace" font-size="10.5">
        <rect x="40" y="24" width="300" height="162" rx="12" fill="none" stroke="#68766D" stroke-width="1.4"/>
        <text x="52" y="46" fill="#68766D">S · всё состояние машины</text>
        <g fill="none" stroke="#2E7B4F" stroke-width="1.4" stroke-dasharray="5 4">
          <ellipse cx="150" cy="92" rx="88" ry="30"/>
        </g>
        <circle cx="106" cy="86" r="5" fill="#26312B"/><text x="116" y="82">sent · ctrl A</text>
        <circle cx="106" cy="106" r="5" fill="#26312B"/><text x="116" y="110">sent · ctrl B</text>
        <circle cx="106" cy="156" r="5" fill="#26312B"/><text x="116" y="160">deleted · ctrl A</text>
        <path d="M348 96 L444 92" stroke="#26312B" stroke-width="2" fill="none"/>
        <path d="M444 92 l-11 -5 v10 z" fill="#26312B"/>
        <path d="M348 152 L444 132" stroke="#26312B" stroke-width="2" fill="none"/>
        <path d="M444 132 l-11 -3 2 10 z" fill="#26312B"/>
        <text x="384" y="80" fill="#26312B">π</text>
        <rect x="452" y="40" width="228" height="132" rx="12" fill="none" stroke="#2E7B4F" stroke-width="2"/>
        <text x="464" y="62" fill="#2E7B4F">D = S / ~ · смысловые точки</text>
        <circle cx="500" cy="92" r="7" fill="#2E7B4F"/><text x="514" y="96">Message = sent</text>
        <circle cx="500" cy="132" r="7" fill="#2E7B4F"/><text x="514" y="136">Message = deleted</text>
        <text x="190" y="200" class="svg-label">разные контроллеры, мьютексы, треды — один класс</text>
      </g>
    </svg>
    <figcaption><b>Разница:</b> π схлопывает машинные различия и сохраняет доменные. Всё, что исчезает при схлопывании, — реализация; всё, что остаётся, — домен.</figcaption>
  </figure>
  <p class="footnote">¹ Цеховой пример: Go-библиотека netlink. README обещает «интерфейс к Linux networking», а онтология читается прямо из файлов: link.go, addr.go, route.go, neigh.go, rule.go → Links, Addresses, Routes, Neighbors, Rules. Смысл лежал в именах.</p>
</section>


<section id="g14">
  <div class="qmark">? · глава 14</div>
  <h2>Откуда смысл берётся вообще — из пикселей?</h2>
  <p>Спустимся на этаж ниже домена — туда, где смысл рождается как таковой. На телефоне загорелись пиксели — а в голове мгновенно: «Вася написал, значит, чего-то хочет». В пикселях физически нет ни Васи, ни намерения, ни дружбы. Смысл не в сигнале: он возникает в отображении <span class="term">сигнал + контекст + модель → значение</span>, и на каждой ступени лестницы — пиксели → уведомление → сообщение → Вася → намерение — <b>добавляются не данные, а связи</b>. Твоё «смысл — совокупность связей» почти точно, с одной поправкой: не любая куча связей, иначе случайный граф был бы осмысленным, — а положение в такой модели отношений, из которого выводимы другие состояния мира и собственные действия.</p>
  <p>У этой туманности есть жёсткая версия: смысл связан с предсказанием. Наблюдение o сворачивается в скрытую переменную z — «сообщение от Васи» — и z сжимает целый веер предсказаний: открою мессенджер — там текст; не отвечу — Вася решит, что игнорирую. <b>Смысл X — это то, какие выводы становятся возможными, если считать нечто X.</b> Понятие — машина выводов, а цикл целиком: наблюдение → смысл → предсказание → действие. И это ровно наша скобка, только в восприятии: двадцать тысяч пикселей → [уведомление] → [сообщение от Васи] → [Вася хочет поговорить]. Понятие — семантический модуль: кластер с плотной внутренней причинной связностью. Тот же принцип, который делал модуль модулем, — теперь он делает мысль мыслью.</p>
  <p>Отсюда и ответ, почему в коде не кодируют все эти связи. Слово Message в типе — не контейнер смысла, а <b>указатель на общую модель в головах</b>: семь букв, ссылающихся на объект огромной размерности. Код содержит символы, активирующие смысл, — поэтому naming так фундаментален: sendMessage(message) и process(x) могут исполняться одинаково, но первое разворачивает в голове граф — отправитель, доставка, retry, приватность, — а второе не активирует ничего. Программирование оказывается экстернализацией понятий в формальную систему; мозг и архитектура выполняют одну операцию: плотный кластер связей сворачивается в единицу. Вот последняя причина естественности users/ наверху: <b>эти скобки совпадают со скобками, которыми восприятие уже свернуло мир; Controller и Repository — скобки внутри способа реализации, этажом ниже</b>.</p>
  <figure>
    <svg viewBox="0 0 720 240" role="img" aria-label="Лестница интерпретации от пикселей к намерению">
      <g font-family="ui-monospace,Consolas,monospace" font-size="11">
        <g fill="#68766D">
          <rect x="120" y="182" width="10" height="10"/><rect x="133" y="182" width="10" height="10"/><rect x="146" y="182" width="10" height="10"/><rect x="159" y="182" width="10" height="10"/><rect x="172" y="182" width="10" height="10"/>
          <rect x="120" y="195" width="10" height="10"/><rect x="146" y="195" width="10" height="10"/><rect x="172" y="195" width="10" height="10"/>
          <rect x="120" y="208" width="10" height="10"/><rect x="133" y="208" width="10" height="10"/><rect x="146" y="208" width="10" height="10"/><rect x="159" y="208" width="10" height="10"/><rect x="172" y="208" width="10" height="10"/>
        </g>
        <text x="196" y="204" fill="#68766D">~20 000 пикселей</text>
        <line x1="150" y1="176" x2="150" y2="152" stroke="#26312B" stroke-width="2"/>
        <path d="M150 148 l-5 10 h10 z" fill="#26312B"/>
        <rect x="86" y="112" width="212" height="34" rx="7" fill="#FBFAF7" stroke="#26312B" stroke-width="1.6"/>
        <text x="192" y="134" text-anchor="middle" fill="#26312B">[ уведомление ]</text>
        <line x1="192" y1="108" x2="192" y2="86" stroke="#26312B" stroke-width="2"/>
        <path d="M192 82 l-5 10 h10 z" fill="#26312B"/>
        <rect x="86" y="46" width="212" height="34" rx="7" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2"/>
        <text x="192" y="68" text-anchor="middle" fill="#2E7B4F">[ сообщение от Васи ]</text>
        <line x1="298" y1="63" x2="360" y2="63" stroke="#2E7B4F" stroke-width="2" stroke-dasharray="6 5"/>
        <path d="M360 63 l-10 -5 v10 z" fill="#2E7B4F"/>
        <rect x="366" y="46" width="212" height="34" rx="7" fill="#FBFAF7" stroke="#2E7B4F" stroke-width="2"/>
        <text x="472" y="68" text-anchor="middle" fill="#2E7B4F">[ Вася хочет поговорить ]</text>
        <text x="612" y="120" fill="#68766D">на каждом шаге:</text>
        <text x="612" y="138" fill="#2E7B4F">+ связи,</text>
        <text x="612" y="156" fill="#68766D">не данные</text>
        <text x="366" y="204" fill="#26312B">o → z → P(будущее) → действие</text>
        <text x="366" y="224" fill="#68766D">смысл — сжатие веера предсказаний в одну переменную</text>
      </g>
    </svg>
    <figcaption><b>Разница</b> между сигналом и смыслом: пиксели остаются внизу, а вверх поднимаются только скобки — та же рекурсивная свёртка, что в архитектуре, но выполняемая восприятием.</figcaption>
  </figure>
</section>

<section id="g15">
  <div class="qmark">? · глава 15</div>
  <h2>Что делает сущность сущностью?</h2>
  <p>Времени не хватало во всех наших определениях. Марс меняет координаты, температуру, понемногу даже вещество — а мы говорим «это всё ещё Марс»: понятие — не точка в пространстве признаков, а <b>траектория через него, скреплённая инвариантом</b>. Message: created → sent → delivered → read — «то самое сообщение». Сущность — не набор параметров, а устойчивая идентичность, проходящая через множество состояний. Твоя «живучесть» — почти это, с одним уточнением: важна не абсолютная длительность. Муха №173 в исследовании жизненного цикла — полноценная сущность; взрыв Challenger физически длился секунду, а как семантический объект живёт десятилетия. Важно <b>сохранять идентичность достаточно долго относительно процессов, которые описываешь</b>, — и отсюда ключевое свойство: реидентифицируемость, право снова сказать «та же самая вещь». «Марс» — persistent pointer, переживающий поколения; адрес 0x7ffabcd назавтра пуст. Поэтому <b>устойчивое понятие накапливает связи</b>: на якорь, который не исчезнет, безопасно навешивать граф — доменные сущности и есть semantic anchors.</p>
  <p>Вторая половина твоего наблюдения — «понятия примерно одного уровня» — тоже закон, и у него есть имя: coarse-graining. Атомы → [стена]: атомы не «менее настоящие», они просто не тот уровень разрешения для вопроса «где дверь относительно стены». Список «Южная Америка, Аргентина, мой левый ботинок, атом №8391» неприятен именно потому, что в нём скачет разрешение. Отсюда принцип из книжек, который ты вспомнил: в одной диаграмме, одной таблице, одной функции — примерно один уровень абстракции. Собирая всё: у сильного понятия четыре свойства — <b>связность, устойчивость, идентичность, масштабная самостоятельность</b> (на своём уровне его не приходится постоянно раскрывать).</p>
  <p>И финальное различие, закрывающее вопрос про Validator честнее всего предыдущего. У User есть траектория U(t): сегодня сменился email, завтра имя — same user; вокруг устойчивого центра сами накапливаются identity, состояние, история, инварианты — готовая скобка. У Validator траектории нет: никто не говорит «это тот же validator, что три года назад». Он не объект мира, а <b>оператор над объектами мира</b>: V: X → {valid, invalid}. Сущность — то, что проходит через состояния; механизм — то, что состояния преобразует. Оба — понятия, но разного типа, и язык описания мира собирается из четырёх категорий: объекты, преобразования, связи, события. Поэтому, проектируя, ищи не существительные из речи бизнеса, а <b>устойчивые центры идентичности</b> — якоря, вокруг которых граф может безопасно расти годами.</p>
  <figure>
    <svg viewBox="0 0 720 206" role="img" aria-label="Траектория сущности против оператора">
      <g font-family="ui-monospace,Consolas,monospace" font-size="10.5">
        <rect x="34" y="52" width="356" height="64" rx="32" fill="none" stroke="#2E7B4F" stroke-width="2.2"/>
        <path d="M62 92 Q 130 60 200 86 T 362 80" fill="none" stroke="#68766D" stroke-width="1.6"/>
        <g fill="#FBFAF7" stroke="#26312B" stroke-width="1.8">
          <circle cx="62" cy="92" r="7"/><circle cx="140" cy="74" r="7"/><circle cx="212" cy="88" r="7"/><circle cx="288" cy="76" r="7"/><circle cx="362" cy="80" r="7"/>
        </g>
        <g fill="#68766D">
          <text x="62" y="136" text-anchor="middle">created</text>
          <text x="140" y="136" text-anchor="middle">sent</text>
          <text x="212" y="136" text-anchor="middle">delivered</text>
          <text x="288" y="136" text-anchor="middle">read</text>
          <text x="362" y="136" text-anchor="middle">archived</text>
        </g>
        <text x="212" y="36" text-anchor="middle" class="svg-label big svg-good">«то самое сообщение» · U(t)</text>
        <line x1="34" y1="168" x2="390" y2="168" stroke="#68766D" stroke-width="1.2"/>
        <path d="M390 168 l-10 -4 v8 z" fill="#68766D"/>
        <text x="212" y="188" text-anchor="middle" class="svg-label">время</text>
        <line x1="440" y1="24" x2="440" y2="182" stroke="#C9CFC6" stroke-width="1"/>
        <line x1="478" y1="94" x2="530" y2="94" stroke="#26312B" stroke-width="2"/>
        <path d="M530 94 l-10 -5 v10 z" fill="#26312B"/>
        <text x="478" y="84" fill="#68766D">X</text>
        <rect x="536" y="72" width="52" height="44" rx="6" fill="#FBFAF7" stroke="#68766D" stroke-width="2"/>
        <text x="562" y="99" text-anchor="middle" fill="#26312B">V</text>
        <g stroke="#68766D" stroke-width="1.6" fill="none">
          <path d="M590 84 L 646 62"/><path d="M590 104 L 646 126"/>
        </g>
        <path d="M646 62 l-10 -1 3 8 z" fill="#68766D"/>
        <path d="M646 126 l-9 -6 -1 9 z" fill="#68766D"/>
        <text x="654" y="60">valid</text>
        <text x="654" y="134">invalid</text>
        <text x="566" y="168" text-anchor="middle" class="svg-label">оператор: траектории нет</text>
        <text x="566" y="186" text-anchor="middle" class="svg-label">«тот же validator» не говорят</text>
      </g>
    </svg>
    <figcaption><b>Разница:</b> сущность — нить, которую время не рвёт; механизм — станок, через который нити проходят. Оба нужны, но скобки верхнего уровня ставятся вокруг нитей.</figcaption>
  </figure>
</section>

<footer>
  <p>Источник-диалог исчерпан: с этой итерации конспект достраивается самостоятельно. Прочитал — возвращайся через <span class="term">аппендикс</span>: там все таблицы-проекции, от примитивов и законов до свойств понятия, сущностей против механизмов и языка мира, плюс карантин с открытыми задачами (формула массы связи, мерзкие контрпримеры, критерий границы уровней) — для быстрого вспоминания, когда объяснение уже прожито.</p>
</footer>

</div>
</body>
</html>
