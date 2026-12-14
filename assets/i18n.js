/* Dohn Group · language toggle (EN / DE / KO) */
(function () {
  var T = {
    de: {
      'nav.portfolio': 'Portfolio', 'nav.insights': 'Insights', 'nav.contact': 'Kontakt',
      'hero.eyebrow': 'Private Holding',
      'hero.title': 'Stilles Kapital. <em>Überlegte Beteiligungen.</em>',
      'hero.lede': 'Geduldiges Kapital und ein persönliches Netzwerk für Gründer, die ihr Unternehmen über Europa und Asien hinweg aufbauen. Pre-Seed bis frühe Series A.',
      'pr.label': 'Die Herausforderung', 'pr.title': 'Grenzüberschreitendes Wachstum braucht mehr als Kapital.',
      'pr1.h': 'Kurzfristiges Kapital', 'pr1.p': 'Frühe Finanzierung ist oft an Erwartungen zu Kontrolle, Tempo oder Exit-Zeitpunkt geknüpft.',
      'pr2.h': 'Begrenzter Marktzugang', 'pr2.p': 'Der Eintritt in neue Märkte hängt von vertrauensvollen Beziehungen ab.',
      'pr3.h': 'Grenzüberschreitende Komplexität', 'pr3.p': 'Neue Regulierung, neue Partner und wenige verlässliche Ansprechpartner.',
      'pr.note': 'Unsere Rolle: an der Seite der Gründer, langfristig.',
      'plan.label': 'So funktioniert es', 'plan.title': 'Ein klarer Prozess <em>in drei Schritten.</em>',
      'st1.h': 'Deck teilen', 'st1.p': 'Senden Sie einen Link und eine kurze Übersicht zu Team, Runde und Märkten.',
      'st2.h': 'Gespräch', 'st2.p': 'Ein direkter Austausch zu Team, Markt und Runde, von Gründer zu Gründer.',
      'st3.h': 'Partnerschaft', 'st3.p': 'Wenn es passt, investieren wir und unterstützen über unser Netzwerk in Europa und Asien.',
      'plan.bar': 'Persönliches Kapital. Persönliche Antwort.', 'plan.cta': 'Mit Ihrem Deck starten',
      'win.label': 'Was sich verändert', 'win.title': 'Vom starken lokalen Team <em>zum Unternehmen, das auf zwei Kontinenten zu Hause ist.</em>',
      'w1.h': 'Geduldiges Kapital', 'w1.p': 'Über Jahre gehalten, damit Sie im richtigen Tempo aufbauen.',
      'w2.h': 'Ein vertrauensvolles Netzwerk', 'w2.p': 'Wo es passt, eine persönliche Vorstellung in unserem Netzwerk in Deutschland, Monaco, Zypern, Korea und Japan.',
      'w3.h': 'Ein langfristiger Partner', 'w3.p': 'Verlässlich in jeder Phase des Wachstums.',
      'win.stakes': 'Ohne sie: längere Finanzierungsrunden, früher Kontrollverlust, langsamere internationale Expansion.',
      'nb.title': 'Geduldiges Kapital ist die Basis. <em>Das Netzwerk ist der Hebel.</em>',
      'nb.p': 'Gerade in unsicheren Zeiten zählen vertrauensvolle Beziehungen und eine Präsenz in mehreren Regionen mehr denn je. Über K2MATCH, HERS Monaco und einen breiten Kreis aus Gründern, Investoren und Boards kann die richtige Vorstellung den entscheidenden Unterschied machen.',
      'nb.k2': 'Kuratiertes Matchmaking zwischen Startups und Investoren', 'nb.hers': 'Frauen in Tech und globales Kapital',
      'nb.more': 'Boards & Partner', 'nb.geo': 'Deutschland · Monaco · Zypern · Korea · Japan',
      'faq.label': 'FAQ', 'faq.title': 'Häufige Fragen.',
      'q1': 'In welchen Phasen investieren Sie?', 'a1': 'Pre-Seed bis frühe Series A, vier bis fünf neue Beteiligungen pro Jahr.',
      'q2': 'Welche Sektoren und Regionen?', 'a2': 'KI, Energie, Fintech, Medien, Entertainment, Food sowie Konsum & Wellness, mit Fokus auf Unternehmen, die über Europa und Asien hinweg wachsen.',
      'q3': 'Übernehmen Sie Board-Sitze oder Kontrolle?', 'a3': 'Nein. Wir halten Minderheitsbeteiligungen und unterstützen die Gründer, ohne Kontrolle zu übernehmen.',
      'q4': 'Woher kommt das Kapital?', 'a4': 'Ausschließlich aus eigenen Mitteln. Dohn Group ist eine private Holding, kein Fonds: keine Gebühren, keine externen Investoren.',
      'q5': 'Wie kann ich pitchen?', 'a5': 'Über das Kontaktformular, das Deck als Link. Jede Nachricht wird persönlich beantwortet.',
      'q6': 'Können sich auch Partner und Investoren melden?', 'a6': 'Ja. Bitte wählen Sie im Kontaktformular „Partnerschaft“.',
      'hero.cta1': 'Unternehmen vorstellen', 'hero.cta2': 'Zusammenarbeiten',
      'hero.c1': 'Pre-Seed bis Series A', 'hero.c2': 'Nur eigenes Kapital', 'hero.c3': 'Europa × Asien',
      'approach.title': 'Wie wir investieren.',
      'approach.label': 'Ansatz',
      'p1.h': 'Minderheitsbeteiligungen', 'p1.p': 'Keine Board-Kontrolle. Die Führung bleibt bei den Gründern.',
      'p2.h': 'Eigenes Kapital', 'p2.p': 'Nur eigenes Kapital. Keine externen Investoren.',
      'p3.h': 'Langer Horizont', 'p3.p': 'Über Jahre gehalten, nicht Quartale.',
      'sectors.label': 'Bevorzugte Sektoren',
      's.ai': 'KI', 's.energy': 'Energie', 's.fintech': 'Fintech', 's.media': 'Medien', 's.ent': 'Entertainment', 's.food': 'Food', 's.cw': 'Konsum & Wellness',
      'about.label': 'Über uns',
      'about.p1': 'Eine Struktur, kein Fonds: keine Gebühren, kein Fundraising-Mandat.',
      'about.p2': 'Über direkte Beziehungen statt öffentlichem Dealflow, mit Fokus auf Frühphasen-Unternehmen für <strong>grenzüberschreitende Märkte</strong>.',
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
      'contact.intro': 'Pitches, Partnerschaften, Vorträge, Presse- oder Artikelanfragen: Erzählen Sie uns, worum es geht. Jede Nachricht wird persönlich beantwortet.',
      'f.name': 'Name *', 'f.email': 'E-Mail *', 'f.company': 'Unternehmen', 'f.deck': 'Deck oder Link',
      'f.deckph': 'DocSend, Google Drive, Dropbox…', 'f.topic': 'Thema *',
      'f.o5': 'Vorträge & Events',
      'f.o6': 'Artikel & Gastbeiträge',
      'q7': 'Kann ich einen Vortrag, ein Interview oder einen Artikel anfragen?',
      'a7': 'Ja. Alexandros spricht über Early-Stage-Investments und den Aufbau von Unternehmen zwischen Europa und Asien. Bitte wählen Sie im Kontaktformular das passende Thema.',
      'f.o1': 'Pitch / Investment', 'f.o2': 'Partnerschaft', 'f.o3': 'Presse & Interviews', 'f.o4': 'Sonstiges',
      'f.stage': 'Phase (für Pitches)', 'f.select': 'Auswählen', 'f.message': 'Nachricht *',
      'f.hint': 'Für Pitches bitte das Deck als Link teilen (DocSend, Drive, Dropbox). Keine Datei-Uploads.',
      'f.consent': 'Ich bin einverstanden, dass Dohn Group meine Angaben speichert, um diese Anfrage zu beantworten. Sie werden nicht an Dritte weitergegeben.',
      'f.send': 'Anfrage senden →', 'f.or': 'Oder per E-Mail an',
      'quote': '„Großartige Unternehmen werden von Gründern gebaut. Der richtige Partner zum richtigen Zeitpunkt hilft ihnen nur, weiter und schneller zu kommen.“',
      'founder.role': 'Gründer, Dohn Group · Business Angel',
      'founder.bio': 'Baut und unterstützt Unternehmen in der Frühphase. Mitgründer von K2MATCH und HERS Monaco, in einigen Boards tätig und arbeitet still mit Gründern und Investoren in Europa und Asien.',
      'motto': 'Geduld. Treue. Haltung.',
      'motto.note': '* Geduld. Treue. Haltung. Drei preußische Tugenden hinter unserer Art zu investieren: Zeit, damit Unternehmen wachsen, Treue zu Gründern in guten wie in harten Zeiten, und ein Wort, das gilt.',
      'net.monaco': '<tspan class="cap-m">M</tspan>onaco', 'net.germany': 'Deutschland', 'net.cyprus': 'Zypern', 'net.korea': 'Korea', 'net.japan': 'Japan',
      'net.cap': 'Brücken zwischen Europa und Asien.',
      'footer.note': 'Private Holding. Kein Angebot zur Kapitalanlage.',
      'msg.sending': 'Wird gesendet…',
      'msg.ok': 'Vielen Dank. Ihre Nachricht ist angekommen, ich melde mich persönlich.',
      'msg.err': 'Etwas ist schiefgelaufen. Bitte schreiben Sie an alex@dohngroup.com.'
    },
    ko: {
      'nav.portfolio': '포트폴리오', 'nav.insights': '인사이트', 'nav.contact': '문의',
      'hero.eyebrow': '프라이빗 홀딩',
      'hero.title': '조용한 자본. <em>신중한 투자.</em>',
      'hero.lede': '유럽과 아시아를 무대로 회사를 키우는 창업자를 위한 인내심 있는 자본과 개인적인 네트워크. 프리시드부터 초기 시리즈 A까지.',
      'pr.label': '과제', 'pr.title': '국경을 넘는 성장에는 자본 이상의 것이 필요합니다.',
      'pr1.h': '단기 지향 자본', 'pr1.p': '초기 투자에는 종종 경영권, 속도, 엑싯 시점에 대한 기대가 따릅니다.',
      'pr2.h': '제한된 시장 접근', 'pr2.p': '새로운 시장 진출은 신뢰할 수 있는 관계에 달려 있습니다.',
      'pr3.h': '국경 간 복잡성', 'pr3.p': '새로운 규제, 새로운 파트너, 그리고 믿을 만한 창구의 부족.',
      'pr.note': '저희의 역할: 창업자 곁에서, 장기적으로.',
      'plan.label': '진행 방식', 'plan.title': '명확한 절차, <em>세 단계.</em>',
      'st1.h': '피치덱 공유', 'st1.p': '링크와 함께 팀, 라운드, 시장에 대한 간단한 개요를 보내주세요.',
      'st2.h': '대화', 'st2.p': '팀, 시장, 라운드에 대해 창업자 대 창업자로 직접 나누는 대화.',
      'st3.h': '파트너십', 'st3.p': '잘 맞는다면 투자하고, 유럽과 아시아의 네트워크로 지원합니다.',
      'plan.bar': '개인 자본. 직접 드리는 답변.', 'plan.cta': '피치덱으로 시작하기',
      'win.label': '달라지는 점', 'win.title': '강한 로컬 팀에서 <em>두 대륙에서 활동하는 회사로.</em>',
      'w1.h': '인내심 있는 자본', 'w1.p': '수년간 함께하며, 알맞은 속도로 성장할 수 있게 합니다.',
      'w2.h': '신뢰의 네트워크', 'w2.p': '꼭 맞는 경우, 독일·모나코·키프로스·한국·일본에 걸친 저희 네트워크 안에서 직접 소개해 드립니다.',
      'w3.h': '장기적인 파트너', 'w3.p': '성장의 모든 단계에서 함께합니다.',
      'win.stakes': '그렇지 않다면: 더 긴 투자 유치 기간, 이른 경영권 상실, 더딘 해외 진출.',
      'nb.title': '인내심 있는 자본이 기반입니다. <em>네트워크는 그 힘을 키웁니다.</em>',
      'nb.p': '불확실한 시대일수록 신뢰할 수 있는 관계와 여러 지역에 걸친 기반이 그 어느 때보다 중요합니다. K2MATCH, HERS Monaco, 그리고 창업자·투자자·이사회로 이어진 폭넓은 네트워크 안에서, 적절한 소개가 결정적인 차이를 만들 수 있습니다.',
      'nb.k2': '스타트업과 투자자를 잇는 큐레이션 매칭', 'nb.hers': '테크 분야 여성과 글로벌 자본',
      'nb.more': '이사회 & 파트너', 'nb.geo': '독일 · 모나코 · 키프로스 · 한국 · 일본',
      'faq.label': 'FAQ', 'faq.title': '자주 묻는 질문.',
      'q1': '어떤 단계에 투자하나요?', 'a1': '프리시드부터 초기 시리즈 A까지, 매년 4~5건의 신규 투자.',
      'q2': '어떤 분야와 지역인가요?', 'a2': 'AI, 에너지, 핀테크, 미디어, 엔터테인먼트, 푸드, 소비재·웰니스. 유럽과 아시아를 잇는 회사에 집중합니다.',
      'q3': '이사회 자리나 경영권을 요구하나요?', 'a3': '아니요. 소수 지분을 보유하며 경영권 없이 창업자를 지원합니다.',
      'q4': '자본은 어디에서 오나요?', 'a4': '오직 자기자본입니다. Dohn Group은 펀드가 아닌 프라이빗 홀딩으로, 수수료도 외부 투자자도 없습니다.',
      'q5': '어떻게 피칭하나요?', 'a5': '문의 양식을 통해 피치덱을 링크로 공유해 주세요. 모든 메시지에 직접 답변드립니다.',
      'q6': '파트너나 투자자도 연락할 수 있나요?', 'a6': '네. 문의 양식에서 ‘파트너십’을 선택해 주세요.',
      'hero.cta1': '회사 소개하기', 'hero.cta2': '협업 문의',
      'hero.c1': '프리시드~시리즈 A', 'hero.c2': '자기자본 투자', 'hero.c3': '유럽 × 아시아',
      'approach.title': '투자 원칙.',
      'approach.label': '투자 원칙',
      'p1.h': '소수 지분', 'p1.p': '이사회 통제 없음. 경영은 창업자가 이끕니다.',
      'p2.h': '개인 자본', 'p2.p': '오직 자기 자본. 외부 투자자 없음.',
      'p3.h': '장기적 관점', 'p3.p': '분기가 아닌 수년 단위로.',
      'sectors.label': '선호 분야',
      's.ai': 'AI', 's.energy': '에너지', 's.fintech': '핀테크', 's.media': '미디어', 's.ent': '엔터테인먼트', 's.food': '식품', 's.cw': '소비재 & 웰니스',
      'about.label': '소개',
      'about.p1': '펀드가 아닌 투자 구조: 수수료도, 펀드레이징 의무도 없습니다.',
      'about.p2': '직접적인 관계를 통해 발굴하며, <strong>국경을 넘는 시장</strong>을 겨냥하는 초기 기업에 집중합니다.',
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
      'contact.intro': '피칭, 파트너십, 강연, 언론 또는 기고 요청 등 어떤 내용이든 알려주세요. 모든 메시지에 직접 답변드립니다.',
      'f.name': '이름 *', 'f.email': '이메일 *', 'f.company': '회사', 'f.deck': '피치덱 또는 링크',
      'f.deckph': 'DocSend, Google Drive, Dropbox…', 'f.topic': '주제 *',
      'f.o5': '강연 & 행사',
      'f.o6': '기고 & 아티클',
      'q7': '강연, 인터뷰 또는 기고를 요청할 수 있나요?',
      'a7': '네. Alexandros는 초기 단계 투자와 유럽과 아시아를 잇는 회사 성장에 대해 이야기합니다. 문의 양식에서 해당 주제를 선택해 주세요.',
      'f.o1': '피칭 / 투자', 'f.o2': '파트너십', 'f.o3': '언론 & 인터뷰', 'f.o4': '기타',
      'f.stage': '단계 (피칭 시)', 'f.select': '선택', 'f.message': '메시지 *',
      'f.hint': '피칭의 경우 피치덱을 링크로 공유해 주세요(DocSend, Drive, Dropbox). 파일 업로드는 받지 않습니다.',
      'f.consent': '본 문의에 답변하기 위해 Dohn Group이 제 정보를 저장하는 데 동의합니다. 정보는 제3자와 공유되지 않습니다.',
      'f.send': '문의 보내기 →', 'f.or': '또는 이메일:',
      'quote': '“위대한 기업은 창업자가 만듭니다. 적절한 시기의 올바른 파트너는 그들이 더 멀리, 더 빨리 나아가도록 도울 뿐입니다.”',
      'founder.role': 'Dohn Group 창업자 · 엔젤 투자자',
      'founder.bio': '초기 단계 기업을 만들고 지원합니다. K2MATCH와 HERS Monaco의 공동 창업자이며, 몇몇 이사회에서 활동하고, 유럽과 아시아의 창업자 및 투자자와 조용히 함께 일합니다.',
      'motto': '인내. 신의. 품격.',
      'motto.note': '* 인내. 신의. 품격. 우리의 투자 방식을 이루는 세 가지 프로이센의 덕목: 기업이 성장할 시간, 좋은 때나 힘든 때나 창업자 곁을 지키는 신의, 그리고 지켜지는 약속.',
      'net.monaco': '모나코', 'net.germany': '독일', 'net.cyprus': '키프로스', 'net.korea': '한국', 'net.japan': '일본',
      'net.cap': '유럽과 아시아를 잇는 가교.',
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
