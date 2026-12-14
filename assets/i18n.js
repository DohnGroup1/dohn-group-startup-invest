/* Dohn Group · language toggle (EN / DE / KO) */
(function () {
  var T = {
    de: {
      'nav.portfolio': 'Portfolio', 'nav.insights': 'Insights', 'nav.contact': 'Kontakt',
      'hero.eyebrow': 'Private Holding',
      'hero.title': 'Stilles Kapital. <em>Überlegte Beteiligungen.</em>',
      'hero.lede': 'Dohn Group geht jedes Jahr vier bis fünf langfristige Beteiligungen ein, von Pre-Seed über Seed bis gelegentlich zur frühen Series A. Wir unterstützen großartige Gründerteams in Europa und Asien, denn Unternehmertum verdient geduldiges, stilles Kapital.',
      'approach.label': 'Ansatz',
      'p1.h': 'Minderheitsbeteiligungen', 'p1.p': 'Keine Kontrolle im Board, keine Mehrheitsbeteiligungen: Kapital an der Seite der Gründer, nicht vor ihnen.',
      'p2.h': 'Eigenes Kapital', 'p2.p': 'Ausschließlich aus eigenen Mitteln des Gründers finanziert. Keine externen Investoren, kein Fremdkapital.',
      'p3.h': 'Langer Horizont', 'p3.p': 'Gehalten über Jahre, nicht Quartale: Überzeugung statt schneller Umschlag.',
      'sectors.label': 'Bevorzugte Sektoren',
      's.ai': 'KI', 's.energy': 'Energie', 's.fintech': 'Fintech', 's.media': 'Medien', 's.ent': 'Entertainment', 's.food': 'Food', 's.cw': 'Konsum & Wellness',
      'about.label': 'Über uns',
      'about.p1': 'Alexandros Dohn ist Business Angel und investiert über Dohn Group statt als Privatperson: eine Struktur, kein Fonds, ohne Gebühren oder Fundraising-Mandat.',
      'about.p2': 'Beteiligungen entstehen über direkte Beziehungen statt über öffentlichen Dealflow, mit Fokus auf Unternehmen in der Frühphase, die für <strong>grenzüberschreitende Märkte</strong> bauen.',
      'pf.label': 'Aktuelle Beteiligungen',
      'pf.title': 'Gründerteams, die wir unterstützen, <em>von Zypern und Deutschland bis Korea und in die USA.</em>',
      'pf.enerkite': 'Flugwindenergie: autonome Drachen nutzen stärkere Höhenwinde für günstigen, sauberen Strom.',
      'pf.pathwize': 'Geprüfte Fachexperten für KI-Training und -Evaluierung, von RLHF und Modell-Evals bis Red-Teaming.',
      'pf.veda': 'Ayurveda-inspirierte Bio-Nahrungsergänzung und Selfcare, hergestellt und laborgeprüft in Deutschland.',
      'pf.usllc': 'Begleitete US-LLC-Gründung für Gründer außerhalb der USA: Wyoming oder Florida, Registered Agent, EIN und Compliance im ersten Jahr.',
      'pf.cyprus': 'Online-Gründung einer Cyprus Limited mit persönlichem Steuerberater, optional mit Umzugs- und Non-Dom-Begleitung.',
      'tag.Cyprus': 'Zypern',
      'pf.waiff': 'Die Seoul-Ausgabe des World AI Film Festival, die KI-Filmemachen in Korea mit dem internationalen Festivalzirkuit verbindet.',
      'tag.Energy': 'Energie', 'tag.Germany': 'Deutschland', 'tag.AI': 'KI', 'tag.Data': 'Daten',
      'tag.Consumer & Wellness': 'Konsum & Wellness', 'tag.Founder Services': 'Gründer-Services', 'tag.USA': 'USA',
      'tag.Media & Entertainment': 'Medien & Entertainment', 'tag.Korea': 'Korea',
      'insights.label': 'Insights', 'insights.all': 'Alle Artikel →',
      'insights.title': 'Notizen aus der <em>Frühphase.</em>',
      'post1.cat': 'Beziehungen', 'post1.t': 'Vertrauen, Beziehungen und Netzwerk kommen vor dem Term Sheet',
      'post1.p': 'Warum Vertrauen, langfristige Beziehungen und das richtige Netzwerk mehr zählen als die Bewertung.',
      'post2.cat': 'Gründer', 'post2.t': 'Worauf ich bei Pre-Seed-Teams achte',
      'post2.p': 'Bevor es Traktion gibt, ist das Team die These. Ein paar Signale, die für mich zählen.',
      'post3.cat': 'Märkte', 'post3.t': 'Unternehmen zwischen Europa und Asien',
      'post3.p': 'Warum grenzüberschreitende Unternehmen meine Aufmerksamkeit bekommen, von Berlin bis Seoul.',
      'date': 'Dez. 2026', 'read': 'Lesen (EN)',
      'contact.label': 'Kontakt',
      'contact.title': 'Bauen Sie etwas, <span class="serif">das Rückhalt verdient?</span>',
      'contact.intro': 'Schicken Sie eine kurze Nachricht zu Ihrem Unternehmen, Ihrem Team und Ihrer Finanzierungsrunde. Ich lese jede Nachricht und antworte persönlich.',
      'f.name': 'Name *', 'f.email': 'E-Mail *', 'f.company': 'Unternehmen', 'f.deck': 'Deck-Link',
      'f.deckph': 'DocSend, Google Drive, Dropbox…', 'f.topic': 'Thema *',
      'f.o1': 'Pitch / Investment', 'f.o2': 'Partnerschaft', 'f.o3': 'Presse & Vorträge', 'f.o4': 'Sonstiges',
      'f.stage': 'Phase', 'f.select': 'Auswählen', 'f.message': 'Nachricht *',
      'f.hint': 'Bitte teilen Sie Ihr Deck als Link (DocSend, Google Drive, Dropbox, WeTransfer oder Pitch). Keine Datei-Uploads, so landet nichts ungeprüft hier.',
      'f.consent': 'Ich bin einverstanden, dass Dohn Group meine Angaben speichert, um diese Anfrage zu beantworten. Sie werden nicht an Dritte weitergegeben.',
      'f.send': 'Anfrage senden →', 'f.or': 'Oder per E-Mail an',
      'quote': '„Großartige Unternehmen werden von Gründern gebaut. Der richtige Partner zum richtigen Zeitpunkt hilft ihnen nur, weiter und schneller zu kommen.“',
      'founder.role': 'Gründer, Dohn Group · Business Angel',
      'founder.bio': 'Alexandros baut und unterstützt Unternehmen in der Frühphase. Neben Dohn Group hat er K2MATCH mitgegründet, eine kuratierte Plattform, die Gründer und Investoren zusammenbringt, sowie HERS Monaco, ein Treffen für Gründerinnen im Tech-Bereich und internationales Kapital. Zudem ist er in einigen Boards tätig. Den Großteil seiner Zeit verbringt er damit, still mit Gründern und Investoren in Europa und Asien zu arbeiten.',
      'motto': 'Geduld. Treue. Haltung.',
      'motto.note': '* Geduld. Treue. Haltung. Drei alte preußische Tugenden, die unsere Art zu investieren prägen. Geduld, um Unternehmen die Jahre zu geben, die sie brauchen. Treue, um Gründern in guten wie in schwierigen Zeiten zur Seite zu stehen. Haltung, um ein Partner zu sein, auf dessen Wort Verlass ist. Zwischen Gründer und Investor kommt Vertrauen vor dem Term Sheet.',
      'net.monaco': '<tspan class="cap-m">M</tspan>onaco', 'net.germany': 'Deutschland', 'net.cyprus': 'Zypern', 'net.korea': 'Korea', 'net.japan': 'Japan',
      'net.cap': 'Persönliches Netzwerk, Brücken zwischen Europa und Asien',
      'footer.note': 'Private Holding. Kein Angebot zur Kapitalanlage.',
      'msg.sending': 'Wird gesendet…',
      'msg.ok': 'Vielen Dank. Ihre Nachricht ist angekommen, ich melde mich persönlich.',
      'msg.err': 'Etwas ist schiefgelaufen. Bitte schreiben Sie an alex@dohngroup.com.'
    },
    ko: {
      'nav.portfolio': '포트폴리오', 'nav.insights': '인사이트', 'nav.contact': '문의',
      'hero.eyebrow': '프라이빗 홀딩',
      'hero.title': '조용한 자본. <em>신중한 투자.</em>',
      'hero.lede': 'Dohn Group은 매년 4~5건의 장기 지분 투자를 진행합니다. 프리시드부터 시드, 때로는 초기 시리즈 A까지 투자하며, 유럽과 아시아의 뛰어난 창업팀을 지원합니다. 기업가 정신에는 인내심 있는 조용한 자본이 필요하기 때문입니다.',
      'approach.label': '투자 원칙',
      'p1.h': '소수 지분', 'p1.p': '이사회 통제나 과반 지분 없이, 창업자 앞이 아닌 곁에서 함께하는 자본입니다.',
      'p2.h': '개인 자본', 'p2.p': '전적으로 설립자 개인 자금으로 운용됩니다. 외부 투자자나 제3자 자금은 없습니다.',
      'p3.h': '장기적 관점', 'p3.p': '분기가 아닌 수년 단위로 보유합니다. 회전보다 확신을 택합니다.',
      'sectors.label': '선호 분야',
      's.ai': 'AI', 's.energy': '에너지', 's.fintech': '핀테크', 's.media': '미디어', 's.ent': '엔터테인먼트', 's.food': '식품', 's.cw': '소비재 & 웰니스',
      'about.label': '소개',
      'about.p1': 'Alexandros Dohn은 개인이 아닌 Dohn Group을 통해 투자하는 엔젤 투자자입니다. 펀드가 아닌 투자 구조로, 수수료나 펀드레이징 의무가 없습니다.',
      'about.p2': '공개 딜플로우가 아닌 직접적인 관계를 통해 투자 기회를 발굴하며, <strong>국경을 넘는 시장</strong>을 겨냥하는 초기 기업에 집중합니다.',
      'pf.label': '최근 투자',
      'pf.title': '우리가 함께하는 창업팀, <em>키프로스와 독일에서 한국, 미국까지.</em>',
      'pf.enerkite': '공중 풍력 에너지: 자율 비행 연이 고고도의 강한 바람으로 저렴하고 깨끗한 전력을 생산합니다.',
      'pf.pathwize': 'RLHF, 모델 평가부터 레드팀까지, AI 학습과 평가를 위한 검증된 분야별 전문가를 제공합니다.',
      'pf.veda': '아유르베다에서 영감을 받은 유기농 보충제와 셀프케어 제품으로, 독일에서 제조 및 실험실 검증을 거쳤습니다.',
      'pf.usllc': '미국 외 창업자를 위한 미국 LLC 설립 지원: 와이오밍 또는 플로리다, 등록 대리인, EIN 및 첫해 컴플라이언스까지.',
      'pf.cyprus': '전담 세무 자문과 함께하는 키프로스 법인(Cyprus Limited) 온라인 설립, 선택형 이주 및 Non-Dom 지원 포함.',
      'tag.Cyprus': '키프로스',
      'pf.waiff': 'World AI Film Festival의 서울 에디션으로, 한국의 AI 영화 제작을 세계 영화제 무대와 연결합니다.',
      'tag.Energy': '에너지', 'tag.Germany': '독일', 'tag.AI': 'AI', 'tag.Data': '데이터',
      'tag.Consumer & Wellness': '소비재 & 웰니스', 'tag.Founder Services': '창업 서비스', 'tag.USA': '미국',
      'tag.Media & Entertainment': '미디어 & 엔터테인먼트', 'tag.Korea': '한국',
      'insights.label': '인사이트', 'insights.all': '전체 글 보기 →',
      'insights.title': '<em>초기 단계</em>의 기록.',
      'post1.cat': '관계', 'post1.t': '신뢰, 관계, 네트워크는 텀시트보다 먼저입니다',
      'post1.p': '왜 신뢰와 장기적인 관계, 올바른 네트워크가 밸류에이션보다 중요한가.',
      'post2.cat': '창업자', 'post2.t': '프리시드 팀에서 제가 보는 것',
      'post2.p': '트랙션이 없을 때는 팀이 곧 투자 논리입니다. 제가 중요하게 보는 몇 가지 신호.',
      'post3.cat': '시장', 'post3.t': '유럽과 아시아 사이에서 성장하기',
      'post3.p': '베를린에서 서울까지, 국경을 넘는 기업에 주목하는 이유.',
      'date': '2026년 12월', 'read': '읽기 (영문)',
      'contact.label': '문의',
      'contact.title': '<span class="serif">투자할 가치가 있는</span> 무언가를 만들고 계신가요?',
      'contact.intro': '회사, 팀, 그리고 현재 투자 유치 계획에 대해 간단히 알려주세요. 모든 메시지를 직접 읽고 답변드립니다.',
      'f.name': '이름 *', 'f.email': '이메일 *', 'f.company': '회사', 'f.deck': '피치덱 링크',
      'f.deckph': 'DocSend, Google Drive, Dropbox…', 'f.topic': '주제 *',
      'f.o1': '피칭 / 투자', 'f.o2': '파트너십', 'f.o3': '언론 & 강연', 'f.o4': '기타',
      'f.stage': '단계', 'f.select': '선택', 'f.message': '메시지 *',
      'f.hint': '피치덱은 링크로 공유해 주세요(DocSend, Google Drive, Dropbox, WeTransfer, Pitch). 파일 업로드는 받지 않으므로 검증되지 않은 파일이 들어오지 않습니다.',
      'f.consent': '본 문의에 답변하기 위해 Dohn Group이 제 정보를 저장하는 데 동의합니다. 정보는 제3자와 공유되지 않습니다.',
      'f.send': '문의 보내기 →', 'f.or': '또는 이메일:',
      'quote': '“위대한 기업은 창업자가 만듭니다. 적절한 시기의 올바른 파트너는 그들이 더 멀리, 더 빨리 나아가도록 도울 뿐입니다.”',
      'founder.role': 'Dohn Group 창업자 · 엔젤 투자자',
      'founder.bio': 'Alexandros는 초기 단계 기업을 만들고 지원합니다. Dohn Group 외에도 창업자와 투자자를 연결하는 큐레이션 플랫폼 K2MATCH와 여성 테크 창업자와 글로벌 자본을 잇는 모임 HERS Monaco를 공동 창업했습니다. 또한 몇몇 이사회에서 활동하고 있습니다. 대부분의 시간은 유럽과 아시아의 창업자 및 투자자와 조용히 함께 일하는 데 씁니다.',
      'motto': '인내. 신의. 품격.',
      'motto.note': '* 인내. 신의. 품격. 우리의 투자 방식을 이루는 세 가지 오래된 프로이센의 덕목입니다. 인내는 기업에 필요한 시간을 기다려 주는 것, 신의는 좋은 때나 어려운 때나 창업자 곁을 지키는 것, 품격은 말에 책임지는 파트너가 되는 것입니다. 창업자와 투자자 사이에서는 텀시트보다 신뢰가 먼저입니다.',
      'net.monaco': '모나코', 'net.germany': '독일', 'net.cyprus': '키프로스', 'net.korea': '한국', 'net.japan': '일본',
      'net.cap': '유럽과 아시아를 잇는 개인 네트워크',
      'footer.note': '개인 투자 지주회사입니다. 투자 권유가 아닙니다.',
      'msg.sending': '전송 중…',
      'msg.ok': '감사합니다. 메시지가 전달되었으며 직접 연락드리겠습니다.',
      'msg.err': '문제가 발생했습니다. alex@dohngroup.com으로 이메일 주세요.'
    }
  };
  var EN = {};
  function capture() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (!(k in EN)) EN[k] = el.textContent; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var k = el.getAttribute('data-i18n-html'); if (!(k in EN)) EN[k] = el.innerHTML; });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { var k = el.getAttribute('data-i18n-ph'); if (!(k in EN)) EN[k] = el.getAttribute('placeholder'); });
    EN['msg.sending'] = 'Sending…';
    EN['msg.ok'] = 'Thank you. Your message has arrived, and I will get back to you personally.';
    EN['msg.err'] = 'Something went wrong. Please email alex@dohngroup.com.';
  }
  function t(k, lang) { var d = T[lang]; return (d && d[k] != null) ? d[k] : EN[k]; }
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var v = t(el.getAttribute('data-i18n'), lang); if (v != null) el.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { var v = t(el.getAttribute('data-i18n-html'), lang); if (v != null) el.innerHTML = v; });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { var v = t(el.getAttribute('data-i18n-ph'), lang); if (v != null) el.setAttribute('placeholder', v); });
    document.querySelectorAll('.lang-menu button').forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    var cur = document.querySelector('.lang-cur'); if (cur) cur.textContent = lang.toUpperCase();
    try { localStorage.setItem('dg-lang', lang); } catch (e) {}
    window.DG_LANG = lang;
  }
  window.DG_T = function (k) { return t(k, window.DG_LANG || 'en'); };
  document.addEventListener('DOMContentLoaded', function () {
    capture();
    var lang = 'en';
    try { lang = localStorage.getItem('dg-lang') || 'en'; } catch (e) {}
    if (!/^(en|de|ko)$/.test(lang)) lang = 'en';
    apply(lang);
    var wrap = document.querySelector('.lang'), btn = document.querySelector('.lang-btn');
    function setOpen(o) { if (!wrap) return; wrap.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    if (btn) btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!wrap.classList.contains('open')); });
    document.querySelectorAll('.lang-menu button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); setOpen(false); });
    });
    document.addEventListener('click', function (e) { if (wrap && !wrap.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  });
})();
