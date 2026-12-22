(function () {
    /* ================= EDIT THIS BLOCK ================= */
    var CONFIG = {
      title: 'Algorithms from the Ground Up',
      subtitle: 'Decolonial and Feminist Interventions',
      edition: 'First Edition',
      publisher: 'Kuza STEAM Generation (KSGen)',
      format: 'PDF',
      editors: 'Rebecca Ryakitimbo (Curator and Editor)',
      year: '2026',
      pages: '76',
      isbn: '',         // optional
      doi: '',          // optional, e.g. 'https://doi.org/...'
      license: 'CC BY-NC-SA 4.0',
      pages: '76',
      filename: 'ALGORITHMS FROM THE GROUND UP Decolonial and Feminist Interventions.pdf',   // name the person sees when the file downloads
      version: '2',   // change this number every time you re-upload the PDF, so nobody gets the old cached copy
      pdf: 'https://tnuztjayhzkrjhxjtgkf.supabase.co/storage/v1/object/public/publications/ALGORITHMS%20FROM%20THE%20GROUND%20UP%20Decolonial%20and%20Feminist%20Interventions.pdf',
      url: 'https://asai.ksgen.or.tz/anthology/',       // page address for citations; empty uses the address of this page
      siteUrl: 'https://asai.genderingaiconference.org/'       // ASAI website address for the footer link
    };
    var LEAD = 'An anthology by fellows of the inaugural cohort of the African Women School of AI, on what AI looks like when it is built from the lived experience of African women.';
    var INTRO = [
        '> What would artificial intelligence look like if its foundations were shaped by the lived experiences, knowledge systems and aspirations of African women?',
        'It is a question that has stayed with us from the beginning, and today we are honoured to present the response of the fellows of the inaugural cohort of the African Women School of AI (ASAI): Algorithms from the Ground Up: Decolonial and Feminist Interventions.',
        'For too long, the global conversation about artificial intelligence has cast Africa as a place of implementation, a source of data, or a continent expected to catch up with progress defined elsewhere. African women are often spoken about, counted and categorised, yet their ideas, technical practice and visions of the future remain poorly documented. This anthology is our intervention in that story.',
        'When we conceived ASAI, an initiative of Core23Lab and KSGen, we did not want only another space for technical training. We wanted a place where African women could engage with AI critically, technically and imaginatively, learning to build while questioning the power structures that shape what is built, and for whom.',
        'In 2025, twenty-eight women from across Africa registered for the inaugural fellowship, and fourteen completed the four months, from Kenya, Nigeria, DR Congo, Malawi, South Africa and Uganda. Others had to step away because of demanding academic and work schedules and unstable conditions in conflict-affected regions, and we honour them too. Those who stayed met online every Tuesday and Friday afternoon and worked through eight modules, from Python basics, data analysis and machine learning to communication and business fundamentals, supported by mentorship and hands-on projects. Mozilla Common Voice sponsored the cohort.',
        'The work then travelled into a wider room. At the Gendering AI Conference 2025, fellows and mentors alike presented their research and projects to practitioners, potential collaborators and funders, with the fellows’ participation supported by IDRC through the Global Center for AI Governance. This anthology is the next chapter: a record of where their thinking has gone since.',
        'Eleven contributors from six countries, Tanzania, Kenya, Malawi, Uganda, the Democratic Republic of Congo and Nigeria, begin from a common point of departure, the places and relationships that formed them. Before the datasets, the methodologies and the technical interventions, there were communities, mothers, classrooms and landscapes that gave rise to the questions they would later bring to their work. From that ground, their writing extends across health, agriculture, climate, urban life, language, law and conservation, and three themes bind it together.',
        'The decolonial perspectives. These chapters question the hierarchies of knowledge that favour certain places, languages and ways of knowing while pushing others to the margins. They refuse to treat African contexts as places to deploy technology designed elsewhere, and ask what it means to build from local realities, languages and knowledge.',
        'The feminist interventions, where the questions are about power. Whose labour is made invisible? Whose experiences are missing from the data? Whose safety is at risk? And who decides what technological progress means? The contributors show how gaps in data become gaps in care, access and protection, especially for women.',
        'The ground-up practice: work that begins in lived experience, on farms, in classrooms, clinics and communities, and builds technology from there. These are not abstract proposals. They are tools, models and programmes shaped by the people they are meant to serve.',
        'Our curator and editor, Rebecca Ryakitimbo, frames the collection as both a record and an invitation: an emerging archive of African women’s thinking, research and technological practice for future generations to encounter, contest and build upon. The fellows do not claim a singular definition of African AI, and that plurality is itself a source of intellectual richness. We have chosen to publish under a Creative Commons licence (CC BY-NC-SA 4.0), permitting the work to be shared, translated and adapted for non-commercial purposes, a decision grounded in knowledge sovereignty and in the recognition of African women’s intellectual and creative labour.',
        'In this sense, the anthology is the mission of ASAI. We exist to equip and empower the next generation of African women leaders in AI, organisers, speakers, builders and researchers, with the skills, networks and opportunities to shape AI that works for everyone. Our vision is to be the leading movement of women in Africa redefining the future of AI through leadership, expertise and advocacy for inclusivity. These eleven fellows embody that aspiration beyond the classroom: women who do not wait for technology to be conferred upon them, but who write, build and lead the conversation themselves.',
        'We want this to be a celebration of the authors and an amplification of their voices. The eleven contributors are Doreen Luhanga, Chinatu Anyanwu, Mary Kama, Jacqueline Jijide, Dr.Chidimma Frances, Nwajiunor Edgar-Odurombi, Judith Kavira, Khatali Anne Kago, Kevin Ziyada Aseru, Abigail Emanuel and Ifeoma Quinette Anugwa, and each is introduced in full in the Contributors section below.',
        'To our eleven contributors: Thank you for trusting us with your stories. The future of AI is not predetermined. It is something we can question, negotiate and reimagine together, and you have already begun.'
      ];
    var THEMES = [
      { icon: 'globe', title: 'Decolonial perspectives', text: 'Questioning the hierarchies of knowledge that favour some places, languages and ways of knowing, and moving beyond treating African contexts as places to deploy technology designed elsewhere.' },
      { icon: 'fist', title: 'Feminist interventions', text: 'Asking whose labour is made invisible, whose experiences are missing from datasets, whose safety is at risk and who decides what technological progress means.' },
      { icon: 'sprout', title: 'Ground-up practice', text: 'Work that starts from lived experience, on farms, in classrooms, clinics and communities, and builds technology from there.' }
    ];
    /* Replace the placeholder entries with the real editors and authors. Remove ph:true once an entry is real. */
    var EDITORS = [
      { name: 'Rebecca Ryakitimbo', role: 'Curator and Editor, Tanzania' }
    ];
    var AUTHORS = [
      { name: 'Doreen Luhanga', role: 'Computer engineer, Malawi', chapter: 'Decolonial Algorithms: Building Technology Rooted in Local Realities' },
      { name: 'Chinatu Anyanwu', role: 'Computer scientist and lecturer, Nigeria', chapter: 'The Politics of the Algorithm: Questioning Neutrality and Designing for African Realities' },
      { name: 'Mary Kama', role: 'Data scientist, Nigeria', chapter: 'Lived Experience as Innovation: A Climate-Aware AI for Health and Agriculture' },
      { name: 'Jacqueline Jijide', role: 'Development and communications professional, Malawi', chapter: 'From Rural Malawi to Gendering AI: Advocating for Digital Inclusion and Local Knowledge' },
      { name: 'Dr.Chidimma Frances', role: 'Research fellow in agricultural extension, Nigeria', chapter: 'The Feminist Data Gap: Reclaiming Knowledge and Designing Inclusive Agri-Tech' },
      { name: 'Nwajiunor Edgar-Odurombi', role: 'Data scientist, Nigeria', chapter: 'Mapping Inequality: Using Geospatial AI to Reveal Urban Vulnerability and Build with Intention' },
      { name: 'Judith Kavira', role: 'Network and telecommunications engineer, DR Congo', chapter: 'Bridging the Language Barrier: Mentorship and Inclusive AI in a French-Speaking Context' },
      { name: 'Khatali Anne Kago', role: 'Finance and development economics researcher, Kenya', chapter: 'From Subsistence to Smart Farming: The Urgency of Ground-Up Data for Agricultural AI' },
      { name: 'Kevin Ziyada Aseru', role: 'Mobile developer and UI/UX designer, Uganda', chapter: 'Omukazi Aguma: Building Systems That Protect, From GBV Detection to Language Inclusion' },
      { name: 'Abigail Emanuel', role: 'Electrical and computer engineer, Tanzania', chapter: 'From Classroom to Conservation: An African Woman\'s Journey to Building AI for Wildlife Protection' },
      { name: 'Ifeoma Quinette Anugwa', role: 'Agricultural extension lecturer and researcher, Nigeria', chapter: 'Co-Creating Climate Resilience: An AI-Enabled Weather System Built with Women Farmers' }
    ];
    /* =================================================== */
  
      var PHOTOS = {
      'Rebecca Ryakitimbo': 'assets/rebecca.png',
      'Doreen Luhanga': 'assets/doreen 2.png',
      'Chinatu Anyanwu': 'assets/Chinatu.png',
      'Mary Kama': 'assets/MARY_KARMA.png',
      'Jacqueline Jijide': 'assets/JACLKNE JIJIDE.png',
      'Dr.Chidimma Frances': 'assets/chidimma 2.png',
      'Nwajiunor Edgar-Odurombi': 'assets/Nwajiunor.png',
      'Judith Kavira': 'assets/judith.png',
      'Khatali Anne Kago': 'assets/Anne_Khatali_transparent.png',
      'Kevin Ziyada Aseru': 'assets/Kevin.png',
      'Abigail Emanuel': 'assets/abby.png',
      'Ifeoma Quinette Anugwa': 'assets/Ifeoma_Anugwa__1_.png'
    };
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var pageUrl = CONFIG.url || location.href.split('#')[0];
  
    var tEl = $('toast'), tT;
    function toast(m) { tEl.textContent = m; tEl.classList.add('show'); clearTimeout(tT); tT = setTimeout(function () { tEl.classList.remove('show'); }, 2400); }
    function copyText(text, ok) {
      var fail = function () { toast('Select the text and press Ctrl+C to copy'); };
      try { navigator.clipboard.writeText(text).then(function () { toast(ok); 
  
      }, 
      fail);
     } 
     catch (e) { 
      fail(); 
    }
    }
  
    $('lead').textContent = LEAD;
    /* about text with read more / read less */
var SHOW_FIRST = 4; // blocks visible before "Read more" (quote + 3 paragraphs)
$('aboutText').innerHTML =
  '<div class="about-body" id="aboutBody">' +
  INTRO.map(function (p, i) {
    if (p.charAt(0) === '>') {
      return '<blockquote class="pull">' + esc(p.slice(1).trim()) + '</blockquote>';
    }
    var cls = i >= SHOW_FIRST ? 'more' : (i === SHOW_FIRST - 1 ? 'fade' : '');
    var html = esc(p);
    AUTHORS.forEach(function (a) {
      html = html.split(esc(a.name)).join('<strong class="nm">' + esc(a.name) + '</strong>');
    });
    ['Algorithms from the Ground Up: Decolonial and Feminist Interventions', 'The decolonial perspectives', 'The feminist interventions', 'The ground-up practice', 'CC BY-NC-SA 4.0'].forEach(function (k) {
      html = html.split(esc(k)).join('<strong class="nm">' + esc(k) + '</strong>');
    });
    return '<p class="' + cls + '">' + html + '</p>';
  }).join('') +
  '</div>' +
  '<button type="button" class="more-btn" id="moreBtn" aria-expanded="false" aria-controls="aboutBody">' +
  '<span>Read more</span><svg class="i"><use href="#i-arrow"/></svg></button>';

var moreBtn = $('moreBtn'), aboutBody = $('aboutBody');
moreBtn.addEventListener('click', function () {
  var open = aboutBody.classList.toggle('open');
  moreBtn.classList.toggle('open', open);
  moreBtn.setAttribute('aria-expanded', open);
  moreBtn.firstChild.textContent = open ? 'Read less' : 'Read more';
  if (!open) $('about').scrollIntoView({ behavior: 'smooth' });
});
    var facts = [['Title', CONFIG.title], ['Subtitle', CONFIG.subtitle], ['Edition', CONFIG.edition], ['Publisher', CONFIG.publisher], ['Year', CONFIG.year], ['Editors', CONFIG.editors], ['Pages', CONFIG.pages], ['Format', CONFIG.format], ['ISBN', CONFIG.isbn], ['DOI', CONFIG.doi], ['Licence', CONFIG.license]];
    $('facts').innerHTML = facts.filter(function (f) { return f[1]; }).map(function (f) { return '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>'; }).join('');
    $('themeGrid').innerHTML = THEMES.map(function (t) { return '<article class="theme"><svg class="i"><use href="#i-' + t.icon + '"/></svg><b>' + esc(t.title) + '</b><span>' + esc(t.text) + '</span></article>'; }).join('');
    $('copy').textContent = '© ' + CONFIG.year + ' ' + CONFIG.publisher + '. Licensed under CC BY-NC-SA 4.0. Copyright in individual contributions remains with their authors.';
    $('dlMeta').textContent = [CONFIG.format, CONFIG.size, CONFIG.pages ? CONFIG.pages + ' pages' : ''].filter(Boolean).join(' · ');
    if (CONFIG.siteUrl) $('siteLink').href = CONFIG.siteUrl;
    document.querySelectorAll('[data-dl]').forEach(function (a) {
      if (!CONFIG.pdf) return;
      var fileUrl = CONFIG.pdf + '?v=' + encodeURIComponent(CONFIG.version);
      var fallback = fileUrl + '&download=' + encodeURIComponent(CONFIG.filename);
      a.href = fallback;
      a.removeAttribute('target');
      a.setAttribute('download', CONFIG.filename);
      a.addEventListener('click', function (e) {
        e.preventDefault();
        toast('Starting download…');
        fetch(fileUrl)
          .then(function (r) { if (!r.ok) throw new Error('bad response'); return r.blob(); })
          .then(function (blob) {
            var u = URL.createObjectURL(blob);
            var l = document.createElement('a');
            l.href = u;
            l.download = CONFIG.filename;
            document.body.appendChild(l);
            l.click();
            l.remove();
            setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
          })
          .catch(function () { window.location.href = fallback; });
      });
    });
  
    /* contributors */
    function initials(n) { var p = n.trim().split(/\s+/); return ((p[0] || '')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
    function person(p, i, isEditor) {
      var tag = p.ph ? '<span class="tag soft">Placeholder</span>' : (isEditor ? '<span class="tag green">Editor</span>' : '');
      var body = '<h3>' + esc(p.name) + '</h3><p class="by">' + esc(p.role || '') + '</p>' + (!isEditor && p.chapter ? '<p class="ch">' + esc(p.chapter) + '</p>' : '');
      return '<article class="card ' + (isEditor ? '' : 'person ') + 'v' + (i % 4) + '" data-q="' + esc((p.name + ' ' + (p.role || '') + ' ' + (p.chapter || '')).toLowerCase()) + '">' + tag +
        '<div class="av"' + (PHOTOS[p.name] ? '' : ' aria-hidden="true"') + '>' + (PHOTOS[p.name] ? '<img src="' + esc('/.netlify/images?url=' + encodeURIComponent('/anthology/' + PHOTOS[p.name]) + '&w=132&h=132&fit=cover&position=top&fm=webp&q=80') + '" alt="' + esc(p.name) + '" width="66" height="66" loading="lazy" decoding="async">' : esc(initials(p.name))) + '</div>' + (isEditor ? '<div>' + body + '</div>' : body) + '</article>';
    }
    $('editors').innerHTML = EDITORS.map(function (p, i) { return person(p, i, true); }).join('');
    $('people').innerHTML = AUTHORS.map(function (p, i) { return person(p, i, false); }).join('');
    function filter() {
      var v = $('q').value.trim().toLowerCase(), n = 0;
      document.querySelectorAll('#people .card').forEach(function (el) { var hit = !v || el.getAttribute('data-q').indexOf(v) > -1; el.hidden = !hit; if (hit) n++; });
      $('count').textContent = n + ' of ' + AUTHORS.length + ' contributors';
      $('none').hidden = n > 0;
    }
    $('q').addEventListener('input', filter); filter();
  
    /* citations */
    var org = 'African Women School of AI (ASAI)', yr = CONFIG.year, ttl = CONFIG.title + ': ' + CONFIG.subtitle, apaTitle = 'Algorithms from the ground up: Decolonial and feminist interventions';
    var styles = [
      { id: 'apa', label: 'APA', text: org + '. (' + yr + '). ' + apaTitle + ' (1st ed.).', html: esc(org) + '. (' + esc(yr) + '). <i>' + esc(apaTitle) + '</i> (1st ed.).' },
      { id: 'mla', label: 'MLA', text: org + '. ' + ttl + '. 1st ed., ' + yr + '.', html: esc(org) + '. <i>' + esc(ttl) + '</i>. 1st ed., ' + esc(yr) + '.' },
      { id: 'chi', label: 'Chicago', text: org + '. ' + ttl + '. 1st ed. ' + yr + '.', html: esc(org) + '. <i>' + esc(ttl) + '</i>. 1st ed. ' + esc(yr) + '.' },
      { id: 'bib', label: 'BibTeX', pre: true, text: '@book{asai_algorithms_ground_up,\n  author    = {{' + org + '}},\n  title     = {' + CONFIG.title + '},\n  subtitle  = {' + CONFIG.subtitle + '},\n  edition   = {1},\n  year      = {' + yr + '}\n}' }
    ]; 
    var org = 'African Women School of AI (ASAI)', yr = CONFIG.year, ttl = CONFIG.title + ': ' + CONFIG.subtitle, apaTitle = 'Algorithms from the ground up: Decolonial and feminist interventions';
    var styles = [
      { id: 'apa', label: 'APA', text: org + '. (' + yr + '). ' + apaTitle + ' (1st ed.).', html: esc(org) + '. (' + esc(yr) + '). <i>' + esc(apaTitle) + '</i> (1st ed.).' },
      { id: 'mla', label: 'MLA', text: org + '. ' + ttl + '. 1st ed., ' + yr + '.', html: esc(org) + '. <i>' + esc(ttl) + '</i>. 1st ed., ' + esc(yr) + '.' },
      { id: 'chi', label: 'Chicago', text: org + '. ' + ttl + '. 1st ed. ' + yr + '.', html: esc(org) + '. <i>' + esc(ttl) + '</i>. 1st ed. ' + esc(yr) + '.' },
      { id: 'bib', label: 'BibTeX', pre: true, text: '@book{asai_algorithms_ground_up,\n  author    = {{' + org + '}},\n  title     = {' + CONFIG.title + '},\n  subtitle  = {' + CONFIG.subtitle + '},\n  edition   = {1},\n  year      = {' + yr + '}\n}' }
    ];
    var cur = 0, tabs = $('tabs');
    tabs.innerHTML = styles.map(function (s, i) { return '<button type="button" role="tab" id="tab-' + s.id + '" aria-controls="panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + s.label + '</button>'; }).join('');
    function show(i) {
      cur = i; var s = styles[i];
      tabs.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-selected', k === i); 
      b.tabIndex = k === i ? 0 : -1; });
      $('citeBody').innerHTML = s.pre ? '<pre class="txt">' + esc(s.text) + '</pre>' : '<p class="txt">' + s.html + '</p>';
      $('panel').setAttribute('aria-labelledby', 'tab-' + s.id);
      $('citeNote').textContent = (CONFIG.editors && CONFIG.year) ? 'Copied text is plain; set the title in italics in your document.' : 'Fields in [brackets] are filled in when the editors and year are confirmed.';
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); 
    if (b) show([].indexOf.call(tabs.children, b)); });
    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); 
      var n = (cur + (e.key === 'ArrowRight' ? 1 : styles.length - 1)) % styles.length; 
      show(n); tabs.children[n].focus();
    });
    $('copyCite').addEventListener('click', function () { copyText(styles[cur].text, styles[cur].label + ' citation copied'); });
    show(0);
  
    /* share */
    var enc = encodeURIComponent(pageUrl);
    $('shLi').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + enc;
    $('copyLink').addEventListener('click', function () { copyText(pageUrl, 'Link copied'); });
  
    /* menu */
    var nav = $('nav'), mb = $('menuBtn');
    mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); 
    mb.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); 
    mb.setAttribute('aria-expanded', 'false'); } });
  
    /* newsletter */
    $('signup').addEventListener('submit', function (e) {
      e.preventDefault(); var i = $('email');
      if (!i.value || !i.checkValidity()) { toast('Enter a valid email address'); 
       i.focus(); return; }
      /* TODO: save i.value to Supabase (for example a "subscribers" table) */
      toast('Thank you, ' + i.value + ' is on the list'); 
      i.value = '';
    });
  })();
  