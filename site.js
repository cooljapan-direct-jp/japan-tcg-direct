/* JapanMania shared script: language switcher + cookie consent */
(function(){
  var LANGS = ['en','zh-TW','zh-CN','es','fr','de','ko','th'];
  var COMMON = {
 "zh-TW": {
  "tagline": "每週報告與代購指南",
  "nav_home": "首頁",
  "nav_wk": "每週報告",
  "wk_h": "本週日本動態",
  "wk_p": "每週整理日本卡牌消息：哪些是官方資訊、哪些只是報導、哪些仍不明確。",
  "wk_link": "閱讀每週報告 →",
  "f_guide": "購買指南",
  "nav_pk": "寶可夢",
  "nav_db": "七龍珠",
  "f_about": "關於我們",
  "f_privacy": "隱私權政策",
  "f_contact": "聯絡我們",
  "f_cookie": "Cookie設定",
  "contact_t": "聯絡我們",
  "aff": "*本站含有聯盟行銷連結。若您透過Buyee購買，我們可能會獲得佣金，您無需支付額外費用。",
  "cb_text": "我們使用分析用Cookie來了解訪客如何使用本站。您可以選擇接受或拒絕。",
  "cb_accept": "接受",
  "cb_reject": "拒絕",
  "p_an_l": "分析：",
  "c_email": "您的電子郵件",
  "c_msg": "訊息",
  "c_send": "送出訊息",
  "f_disc2": "本站為獨立的資訊指南。我們與Buyee或任何購物平台無關，也未獲其背書，且不販售、檢查或寄送商品。所有交易均由您選擇的代購服務處理。",
  "why_h": "在日本搜尋的優點",
  "kw_h": "可在Buyee使用的日文關鍵字",
  "kw_p": "Buyee可以用英文搜尋，但用日文關鍵字搜尋，也能找到賣家只用日文撰寫的商品。",
  "th_kw": "關鍵字",
  "th_mean": "意思・用法",
  "kw_unopened": "未開封的商品。搜尋BOX或卡包時使用。",
  "kw_mibi": "意思是狀態良好，但屬於賣家的主觀標示。",
  "kw_psa": "經鑑定公司評級的卡片。請務必確認證書編號。",
  "kw_bulk": "多張卡片一起出售的組合。",
  "cp_h": "查看商品時的檢查重點",
  "cp_photo": "透過照片確認正面、背面、四角及邊緣是否有刮痕或白邊",
  "cp_lang": "確認是日文版還是英文版（同名卡片的行情也可能不同）",
  "cp_grade": "「已鑑定」屬於賣家自行聲明。請在鑑定公司網站上核對證書編號",
  "cp_cheap": "價格遠低於行情或照片很少的商品，請謹慎判斷",
  "cp_seller": "確認賣家的評價與交易紀錄",
  "cp_total": "出價前，先估算包含Buyee手續費、國際運費及關稅的總額",
  "btn_bin": "查看直購商品 →",
  "btn_auc": "查看拍賣 →",
  "notice_cat": "本站不保證商品的真偽或狀態。購買前請在Buyee商品頁面確認照片與說明並自行判斷。完整的購買流程請參考<a href=\"/buyee-flow\" class=\"fw-bold\">購買指南</a>。",
  "other_h": "其他分類",
  "other_pk": "寶可夢卡牌 →",
  "other_op": "ONE PIECE卡牌 →",
  "other_db": "七龍珠卡牌 →",
  "contact_form": "聯絡表單"
 },
 "zh-CN": {
  "tagline": "每周报告与代购指南",
  "nav_home": "首页",
  "nav_wk": "每周报告",
  "wk_h": "本周日本动态",
  "wk_p": "每周整理日本卡牌消息：哪些是官方信息、哪些只是报道、哪些仍不明确。",
  "wk_link": "阅读每周报告 →",
  "f_guide": "购买指南",
  "nav_pk": "宝可梦",
  "nav_db": "龙珠",
  "f_about": "关于我们",
  "f_privacy": "隐私政策",
  "f_contact": "联系我们",
  "f_cookie": "Cookie设置",
  "contact_t": "联系我们",
  "aff": "*本站包含联盟推广链接。如果您通过Buyee购买，我们可能会获得佣金，您无需支付额外费用。",
  "cb_text": "我们使用分析Cookie来了解访客如何使用本站。您可以选择接受或拒绝。",
  "cb_accept": "接受",
  "cb_reject": "拒绝",
  "p_an_l": "数据分析：",
  "c_email": "您的邮箱",
  "c_msg": "消息",
  "c_send": "发送消息",
  "f_disc2": "本站是独立的信息指南。我们与Buyee或任何购物平台无关联，也未获其认可，且不销售、检查或寄送商品。所有交易均由您选择的代购服务处理。",
  "why_h": "在日本搜索的优势",
  "kw_h": "可在Buyee使用的日语关键词",
  "kw_p": "Buyee可以用英文搜索，但用日语关键词搜索，也能找到卖家只用日语撰写的商品。",
  "th_kw": "关键词",
  "th_mean": "含义・用法",
  "kw_unopened": "未开封的商品。搜索BOX或卡包时使用。",
  "kw_mibi": "意思是品相良好，但属于卖家的主观标注。",
  "kw_psa": "经评级公司评级的卡牌。请务必确认证书编号。",
  "kw_bulk": "多张卡牌一起出售的组合。",
  "cp_h": "查看商品时的检查要点",
  "cp_photo": "通过照片确认正面、背面、四角及边缘是否有划痕或白边",
  "cp_lang": "确认是日文版还是英文版（同名卡牌的行情也可能不同）",
  "cp_grade": "“已鉴定”属于卖家自我声明。请在评级公司网站上核对证书编号",
  "cp_cheap": "价格远低于行情或照片很少的商品，请谨慎判断",
  "cp_seller": "确认卖家的评价和交易记录",
  "cp_total": "出价前，先估算包含Buyee手续费、国际运费及关税的总额",
  "btn_bin": "查看一口价商品 →",
  "btn_auc": "查看拍卖 →",
  "notice_cat": "本站不保证商品的真伪或品相。购买前请在Buyee商品页面确认照片和说明并自行判断。完整的购买流程请参考<a href=\"/buyee-flow\" class=\"fw-bold\">购买指南</a>。",
  "other_h": "其他分类",
  "other_pk": "宝可梦卡牌 →",
  "other_op": "ONE PIECE卡牌 →",
  "other_db": "龙珠卡牌 →",
  "contact_form": "联系表单"
 },
 "es": {
  "tagline": "Informe semanal y guía proxy",
  "nav_home": "Inicio",
  "nav_wk": "Informe semanal",
  "wk_h": "Esta semana en Japón",
  "wk_p": "Resumen semanal de noticias de cartas en Japón: qué es oficial, qué solo se ha informado y qué sigue sin estar claro.",
  "wk_link": "Leer el informe semanal →",
  "f_guide": "Guía de compra",
  "nav_pk": "Pokémon",
  "nav_db": "Dragon Ball",
  "f_about": "Quiénes somos",
  "f_privacy": "Política de privacidad",
  "f_contact": "Contacto",
  "f_cookie": "Configuración de cookies",
  "contact_t": "Contáctanos",
  "aff": "*Este sitio contiene enlaces de afiliado. Podemos recibir una comisión si compras a través de Buyee, sin coste adicional para ti.",
  "cb_text": "Usamos cookies de analítica para entender cómo se usa este sitio. Puedes aceptarlas o rechazarlas.",
  "cb_accept": "Aceptar",
  "cb_reject": "Rechazar",
  "p_an_l": "Analítica:",
  "c_email": "Tu correo electrónico",
  "c_msg": "Mensaje",
  "c_send": "Enviar mensaje",
  "f_disc2": "Este sitio es una guía de información independiente. No estamos afiliados a Buyee ni a ningún marketplace, ni contamos con su respaldo, y no vendemos, inspeccionamos ni enviamos productos. Todas las transacciones las gestiona el servicio proxy que elijas.",
  "why_h": "Ventajas de buscar en Japón",
  "kw_h": "Palabras clave en japonés para Buyee",
  "kw_p": "Buyee permite buscar en inglés, pero si buscas con palabras clave en japonés también encontrarás anuncios que los vendedores escribieron solo en japonés.",
  "th_kw": "Palabra clave",
  "th_mean": "Significado / uso",
  "kw_unopened": "Sin abrir. Úsalo para buscar cajas o sobres.",
  "kw_mibi": "«Buen estado», pero es la valoración del propio vendedor.",
  "kw_psa": "Cartas graduadas por una empresa de gradación. Comprueba siempre el número de certificado.",
  "kw_bulk": "Varias cartas vendidas juntas en un lote.",
  "cp_h": "Qué revisar en un anuncio",
  "cp_photo": "Revisa en las fotos si hay rayones o desgaste blanco en el frente, el dorso, las esquinas y los bordes",
  "cp_lang": "Comprueba si es la edición japonesa o inglesa (el precio puede variar para la misma carta)",
  "cp_grade": "«Graduada» es una afirmación del vendedor. Verifica el número de certificado en la web de la empresa de gradación",
  "cp_cheap": "Ten cuidado con anuncios muy por debajo del precio de mercado o con pocas fotos",
  "cp_seller": "Revisa las valoraciones e historial del vendedor",
  "cp_total": "Antes de pujar, calcula el total con las comisiones de Buyee, el envío internacional y los aranceles",
  "btn_bin": "Ver compra inmediata →",
  "btn_auc": "Ver subastas →",
  "notice_cat": "Este sitio no garantiza la autenticidad ni el estado. Antes de comprar, revisa las fotos y la descripción del anuncio en Buyee y decide por tu cuenta. Para ver todo el proceso de compra, consulta la <a href=\"/buyee-flow\" class=\"fw-bold\">guía de compra</a>.",
  "other_h": "Otras categorías",
  "other_pk": "Cartas Pokémon →",
  "other_op": "Cartas ONE PIECE →",
  "other_db": "Cartas Dragon Ball →",
  "contact_form": "Formulario de contacto"
 },
 "fr": {
  "tagline": "Rapport hebdo et guide proxy",
  "nav_home": "Accueil",
  "nav_wk": "Rapport hebdo",
  "wk_h": "Cette semaine au Japon",
  "wk_p": "Le point hebdomadaire sur les cartes au Japon : ce qui est officiel, ce qui est seulement rapporté et ce qui reste flou.",
  "wk_link": "Lire le rapport hebdo →",
  "f_guide": "Guide d'achat",
  "nav_pk": "Pokémon",
  "nav_db": "Dragon Ball",
  "f_about": "À propos",
  "f_privacy": "Politique de confidentialité",
  "f_contact": "Contact",
  "f_cookie": "Paramètres des cookies",
  "contact_t": "Nous contacter",
  "aff": "*Ce site contient des liens d'affiliation. Nous pouvons percevoir une commission si vous achetez via Buyee, sans frais supplémentaires pour vous.",
  "cb_text": "Nous utilisons des cookies de mesure d'audience pour comprendre comment ce site est utilisé. Vous pouvez les accepter ou les refuser.",
  "cb_accept": "Accepter",
  "cb_reject": "Refuser",
  "p_an_l": "Mesure d'audience :",
  "c_email": "Votre e-mail",
  "c_msg": "Message",
  "c_send": "Envoyer",
  "f_disc2": "Ce site est un guide d'information indépendant. Nous ne sommes ni affiliés à Buyee ou à une plateforme de vente, ni soutenus par eux, et nous ne vendons, n'inspectons ni n'expédions de produits. Toutes les transactions sont gérées par le service proxy de votre choix.",
  "why_h": "Pourquoi chercher au Japon",
  "kw_h": "Mots-clés japonais à utiliser sur Buyee",
  "kw_p": "Buyee permet de chercher en anglais, mais des mots-clés japonais font aussi apparaître les annonces que les vendeurs ont rédigées uniquement en japonais.",
  "th_kw": "Mot-clé",
  "th_mean": "Signification / usage",
  "kw_unopened": "Non ouvert. À utiliser pour chercher des boîtes ou des boosters.",
  "kw_mibi": "« Bon état », mais c'est l'appréciation du vendeur.",
  "kw_psa": "Cartes gradées par une société de gradation. Vérifiez toujours le numéro de certificat.",
  "kw_bulk": "Plusieurs cartes vendues ensemble en lot.",
  "cp_h": "Points à vérifier sur une annonce",
  "cp_photo": "Vérifiez sur les photos les rayures et le blanchiment au recto, au verso, aux coins et sur les bords",
  "cp_lang": "Vérifiez s'il s'agit de l'édition japonaise ou anglaise (les prix peuvent différer pour la même carte)",
  "cp_grade": "« Gradée » est une déclaration du vendeur. Vérifiez le numéro de certificat sur le site de la société de gradation",
  "cp_cheap": "Méfiez-vous des annonces très en dessous du prix du marché ou avec peu de photos",
  "cp_seller": "Vérifiez les évaluations et l'historique du vendeur",
  "cp_total": "Avant d'enchérir, estimez le total avec les frais Buyee, la livraison internationale et les droits de douane",
  "btn_bin": "Voir l'achat immédiat →",
  "btn_auc": "Voir les enchères →",
  "notice_cat": "Ce site ne garantit ni l'authenticité ni l'état des articles. Avant d'acheter, vérifiez les photos et la description de l'annonce sur Buyee et décidez par vous-même. Pour tout le processus d'achat, consultez notre <a href=\"/buyee-flow\" class=\"fw-bold\">guide d'achat</a>.",
  "other_h": "Autres catégories",
  "other_pk": "Cartes Pokémon →",
  "other_op": "Cartes ONE PIECE →",
  "other_db": "Cartes Dragon Ball →",
  "contact_form": "Formulaire de contact"
 },
 "de": {
  "tagline": "Wochenbericht & Proxy-Ratgeber",
  "nav_home": "Startseite",
  "nav_wk": "Wochenbericht",
  "wk_h": "Diese Woche in Japan",
  "wk_p": "Wöchentlicher Überblick über Kartennews aus Japan: was offiziell ist, was nur berichtet wird und was noch unklar ist.",
  "wk_link": "Wochenbericht lesen →",
  "f_guide": "Kaufratgeber",
  "nav_pk": "Pokémon",
  "nav_db": "Dragon Ball",
  "f_about": "Über uns",
  "f_privacy": "Datenschutz",
  "f_contact": "Kontakt",
  "f_cookie": "Cookie-Einstellungen",
  "contact_t": "Kontakt",
  "aff": "*Diese Website enthält Affiliate-Links. Wenn du über Buyee kaufst, erhalten wir möglicherweise eine Provision – für dich ohne Mehrkosten.",
  "cb_text": "Wir verwenden Analyse-Cookies, um zu verstehen, wie diese Website genutzt wird. Du kannst sie akzeptieren oder ablehnen.",
  "cb_accept": "Akzeptieren",
  "cb_reject": "Ablehnen",
  "p_an_l": "Analyse:",
  "c_email": "Deine E-Mail",
  "c_msg": "Nachricht",
  "c_send": "Nachricht senden",
  "f_disc2": "Diese Website ist ein unabhängiger Informationsratgeber. Wir sind weder mit Buyee noch mit einem Marktplatz verbunden oder von ihnen unterstützt und verkaufen, prüfen oder versenden keine Produkte. Alle Transaktionen werden über den von dir gewählten Proxy-Dienst abgewickelt.",
  "why_h": "Warum in Japan suchen",
  "kw_h": "Japanische Suchbegriffe für Buyee",
  "kw_p": "Buyee lässt sich auf Englisch durchsuchen, aber mit japanischen Suchbegriffen findest du auch Angebote, die Verkäufer nur auf Japanisch verfasst haben.",
  "th_kw": "Suchbegriff",
  "th_mean": "Bedeutung / Verwendung",
  "kw_unopened": "Ungeöffnet. Nützlich bei der Suche nach Displays oder Boostern.",
  "kw_mibi": "„Guter Zustand“ – allerdings die Einschätzung des Verkäufers.",
  "kw_psa": "Von einer Grading-Firma bewertete Karten. Prüfe immer die Zertifikatsnummer.",
  "kw_bulk": "Mehrere Karten, die zusammen als Paket verkauft werden.",
  "cp_h": "Worauf du bei einem Angebot achten solltest",
  "cp_photo": "Prüfe auf den Fotos Vorder- und Rückseite, Ecken und Kanten auf Kratzer und Weißstellen",
  "cp_lang": "Prüfe, ob es die japanische oder englische Ausgabe ist (die Preise können sich unterscheiden)",
  "cp_grade": "„Gegradet“ ist eine Angabe des Verkäufers. Prüfe die Zertifikatsnummer auf der Website der Grading-Firma",
  "cp_cheap": "Sei vorsichtig bei Angeboten weit unter Marktpreis oder mit wenigen Fotos",
  "cp_seller": "Prüfe Bewertungen und Verkaufshistorie des Verkäufers",
  "cp_total": "Schätze vor dem Bieten die Gesamtkosten inkl. Buyee-Gebühren, internationalem Versand und Zöllen",
  "btn_bin": "Sofortkauf-Angebote ansehen →",
  "btn_auc": "Auktionen ansehen →",
  "notice_cat": "Diese Website garantiert weder Echtheit noch Zustand. Prüfe vor dem Kauf Fotos und Beschreibung im Buyee-Angebot und entscheide selbst. Den gesamten Kaufablauf findest du in unserem <a href=\"/buyee-flow\" class=\"fw-bold\">Kaufratgeber</a>.",
  "other_h": "Weitere Kategorien",
  "other_pk": "Pokémon-Karten →",
  "other_op": "ONE-PIECE-Karten →",
  "other_db": "Dragon-Ball-Karten →",
  "contact_form": "Kontaktformular"
 },
 "ko": {
  "tagline": "주간 리포트 & 구매대행 가이드",
  "nav_home": "홈",
  "nav_wk": "주간 리포트",
  "wk_h": "이번 주 일본 소식",
  "wk_p": "일본 카드 소식을 매주 정리합니다: 공식 정보, 보도된 내용, 아직 불확실한 내용.",
  "wk_link": "주간 리포트 보기 →",
  "f_guide": "구매 가이드",
  "nav_pk": "포켓몬",
  "nav_db": "드래곤볼",
  "f_about": "소개",
  "f_privacy": "개인정보 처리방침",
  "f_contact": "문의",
  "f_cookie": "쿠키 설정",
  "contact_t": "문의하기",
  "aff": "*이 사이트에는 제휴 링크가 포함되어 있습니다. Buyee를 통해 구매하시면 추가 비용 없이 저희가 수수료를 받을 수 있습니다.",
  "cb_text": "사이트 이용 방식을 파악하기 위해 분석 쿠키를 사용합니다. 동의하거나 거부할 수 있습니다.",
  "cb_accept": "동의",
  "cb_reject": "거부",
  "p_an_l": "분석:",
  "c_email": "이메일",
  "c_msg": "메시지",
  "c_send": "보내기",
  "f_disc2": "이 사이트는 독립적인 정보 가이드입니다. Buyee나 어떤 마켓과도 제휴 관계가 아니며 보증을 받지도 않았고, 상품을 판매·검수·배송하지 않습니다. 모든 거래는 고객님이 선택한 구매대행 서비스가 처리합니다.",
  "why_h": "일본에서 찾는 장점",
  "kw_h": "Buyee에서 쓸 수 있는 일본어 키워드",
  "kw_p": "Buyee는 영어로도 검색할 수 있지만, 일본어 키워드로 검색하면 판매자가 일본어로만 작성한 상품도 찾을 수 있습니다.",
  "th_kw": "키워드",
  "th_mean": "의미·사용법",
  "kw_unopened": "미개봉 상품. 박스나 팩을 찾을 때 사용합니다.",
  "kw_mibi": "'상태 좋음'이라는 뜻이지만 판매자의 주관적인 표기입니다.",
  "kw_psa": "그레이딩 회사의 감정을 받은 카드. 반드시 인증 번호를 확인하세요.",
  "kw_bulk": "여러 장을 묶어서 판매하는 상품.",
  "cp_h": "상품 페이지에서 확인할 점",
  "cp_photo": "사진으로 앞면·뒷면·모서리·가장자리의 흠집과 하얗게 벗겨진 부분을 확인하세요",
  "cp_lang": "일본어판인지 영어판인지 확인하세요 (같은 카드라도 시세가 다를 수 있습니다)",
  "cp_grade": "'감정 완료'는 판매자의 자체 신고입니다. 감정 회사 사이트에서 인증 번호를 조회하세요",
  "cp_cheap": "시세보다 지나치게 싸거나 사진이 적은 상품은 신중하게 판단하세요",
  "cp_seller": "판매자의 평가와 거래 실적을 확인하세요",
  "cp_total": "입찰 전에 Buyee 수수료, 국제 배송비, 관세를 포함한 총액을 계산해 보세요",
  "btn_bin": "즉시구매 상품 보기 →",
  "btn_auc": "경매 보기 →",
  "notice_cat": "이 사이트는 상품의 진품 여부나 상태를 보증하지 않습니다. 구매 전 Buyee 상품 페이지에서 사진과 설명을 확인하고 직접 판단해 주세요. 전체 구매 과정은 <a href=\"/buyee-flow\" class=\"fw-bold\">구매 가이드</a>를 참고하세요.",
  "other_h": "다른 카테고리",
  "other_pk": "포켓몬 카드 →",
  "other_op": "ONE PIECE 카드 →",
  "other_db": "드래곤볼 카드 →",
  "contact_form": "문의 양식"
 },
 "th": {
  "tagline": "รายงานประจำสัปดาห์และคู่มือสั่งซื้อผ่านตัวแทน",
  "nav_home": "หน้าแรก",
  "nav_wk": "รายงานประจำสัปดาห์",
  "wk_h": "สัปดาห์นี้ในญี่ปุ่น",
  "wk_p": "สรุปข่าวการ์ดจากญี่ปุ่นทุกสัปดาห์: อะไรเป็นทางการ อะไรเป็นเพียงรายงาน และอะไรยังไม่ชัดเจน",
  "wk_link": "อ่านรายงานประจำสัปดาห์ →",
  "f_guide": "คู่มือการซื้อ",
  "nav_pk": "โปเกมอน",
  "nav_db": "ดราก้อนบอล",
  "f_about": "เกี่ยวกับเรา",
  "f_privacy": "นโยบายความเป็นส่วนตัว",
  "f_contact": "ติดต่อ",
  "f_cookie": "ตั้งค่าคุกกี้",
  "contact_t": "ติดต่อเรา",
  "aff": "*เว็บไซต์นี้มีลิงก์แอฟฟิลิเอต เราอาจได้รับค่าคอมมิชชันหากคุณซื้อสินค้าผ่าน Buyee โดยคุณไม่ต้องเสียค่าใช้จ่ายเพิ่ม",
  "cb_text": "เราใช้คุกกี้เพื่อการวิเคราะห์ เพื่อทำความเข้าใจว่าผู้เข้าชมใช้งานเว็บไซต์อย่างไร คุณสามารถยอมรับหรือปฏิเสธได้",
  "cb_accept": "ยอมรับ",
  "cb_reject": "ปฏิเสธ",
  "p_an_l": "การวิเคราะห์:",
  "c_email": "อีเมลของคุณ",
  "c_msg": "ข้อความ",
  "c_send": "ส่งข้อความ",
  "f_disc2": "เว็บไซต์นี้เป็นคู่มือข้อมูลอิสระ เราไม่ได้มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Buyee หรือแพลตฟอร์มใดๆ และเราไม่ได้ขาย ตรวจสอบ หรือจัดส่งสินค้า ธุรกรรมทั้งหมดดำเนินการโดยบริการตัวแทนที่คุณเลือก",
  "why_h": "ข้อดีของการค้นหาในญี่ปุ่น",
  "kw_h": "คีย์เวิร์ดภาษาญี่ปุ่นสำหรับค้นหาใน Buyee",
  "kw_p": "Buyee ค้นหาเป็นภาษาอังกฤษได้ แต่หากค้นหาด้วยคีย์เวิร์ดภาษาญี่ปุ่น จะพบรายการที่ผู้ขายเขียนเป็นภาษาญี่ปุ่นเท่านั้นด้วย",
  "th_kw": "คีย์เวิร์ด",
  "th_mean": "ความหมาย / วิธีใช้",
  "kw_unopened": "ยังไม่เปิด ใช้เมื่อค้นหาบ็อกซ์หรือซอง",
  "kw_mibi": "หมายถึงสภาพดี แต่เป็นการประเมินของผู้ขายเอง",
  "kw_psa": "การ์ดที่ผ่านการเกรดจากบริษัทเกรดการ์ด ควรตรวจสอบหมายเลขใบรับรองทุกครั้ง",
  "kw_bulk": "การ์ดหลายใบที่ขายรวมกันเป็นชุด",
  "cp_h": "สิ่งที่ควรตรวจสอบเมื่อดูรายการสินค้า",
  "cp_photo": "ตรวจสอบรูปภาพว่ามีรอยขีดข่วนหรือขอบขาวที่ด้านหน้า ด้านหลัง มุม และขอบหรือไม่",
  "cp_lang": "ตรวจสอบว่าเป็นฉบับภาษาญี่ปุ่นหรือภาษาอังกฤษ (การ์ดชื่อเดียวกันอาจมีราคาต่างกัน)",
  "cp_grade": "“ผ่านการเกรด” เป็นการแจ้งของผู้ขายเอง ควรตรวจสอบหมายเลขใบรับรองบนเว็บไซต์ของบริษัทเกรดการ์ด",
  "cp_cheap": "ระวังรายการที่ราคาต่ำกว่าตลาดมาก หรือมีรูปภาพน้อย",
  "cp_seller": "ตรวจสอบคะแนนและประวัติการขายของผู้ขาย",
  "cp_total": "ก่อนประมูล ควรประเมินยอดรวมทั้งค่าธรรมเนียม Buyee ค่าจัดส่งระหว่างประเทศ และภาษีนำเข้า",
  "btn_bin": "ดูสินค้าซื้อทันที →",
  "btn_auc": "ดูการประมูล →",
  "notice_cat": "เว็บไซต์นี้ไม่รับประกันความเป็นของแท้หรือสภาพสินค้า ก่อนซื้อโปรดตรวจสอบรูปภาพและรายละเอียดในหน้ารายการบน Buyee และตัดสินใจด้วยตนเอง ดูขั้นตอนการซื้อทั้งหมดได้ที่<a href=\"/buyee-flow\" class=\"fw-bold\">คู่มือการซื้อ</a>",
  "other_h": "หมวดหมู่อื่น",
  "other_pk": "การ์ดโปเกมอน →",
  "other_op": "การ์ด ONE PIECE →",
  "other_db": "การ์ดดราก้อนบอล →",
  "contact_form": "แบบฟอร์มติดต่อ"
 }
};
  var PAGE = window.PAGE_I18N || {};

  /* English is read from the HTML itself */
  var EN = {};
  document.querySelectorAll('[data-i18n]').forEach(function(el){ var k=el.dataset.i18n; if(!(k in EN)) EN[k]=el.innerHTML; });
  var md = document.querySelector('meta[name="description"]');
  EN.title = document.title; if (md) EN.desc = md.content;

  function dict(lang){
    var o = {}, c = COMMON[lang] || {}, p = PAGE[lang] || {}, k;
    for (k in c) o[k] = c[k];
    for (k in p) o[k] = p[k];
    return o;
  }
  function pick(){
    try { var p=new URLSearchParams(location.search).get('lang'); if(p && LANGS.indexOf(p)>-1) return p; } catch(e){}
    try { var s=localStorage.getItem('jm_lang'); if(s && LANGS.indexOf(s)>-1) return s; } catch(e){}
    var navs = navigator.languages || [navigator.language || 'en'];
    for (var i=0;i<navs.length;i++){
      var l=(navs[i]||'').toLowerCase();
      if (l.indexOf('zh')===0) return /tw|hk|mo|hant/.test(l) ? 'zh-TW' : 'zh-CN';
      var b=l.split('-')[0];
      if (LANGS.indexOf(b)>-1) return b;
    }
    return 'en';
  }
  function apply(lang, save){
    var d = lang === 'en' ? EN : dict(lang);
    var t = function(k){ return d[k]!=null ? d[k] : EN[k]; };
    document.querySelectorAll('[data-i18n]').forEach(function(el){ var v=t(el.dataset.i18n); if(v!=null) el.innerHTML=v; });
    document.title = t('title');
    if (md && t('desc')) md.content = t('desc');
    document.documentElement.lang = lang;
    var sel = document.getElementById('langSelect'); if (sel) sel.value = lang;
    if (save) { try { localStorage.setItem('jm_lang', lang); } catch(e){} }
  }
  window.changeLanguage = function(lang){
    apply(lang, true);
    if (typeof gtag === 'function') gtag('event', 'change_language', { language: lang });
  };
  apply(pick(), false);

  /* Affiliate click labels: links carry data-jm-label (page type: top / cat / guide / howto / weekly) */
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('a[data-jm-label]') : null;
    if (a && typeof gtag === 'function') {
      gtag('event', 'affiliate_click', { link_label: a.dataset.jmLabel, link_position: a.dataset.jmPos || '', page_path: location.pathname });
    }
  });

  /* Cookie consent (EU visitors) */
  var banner = document.getElementById('cookieBanner');
  if (!banner) return;
  function saved(){ try { return localStorage.getItem('jm_consent'); } catch(e){ return null; } }
  function isEuropeTZ(){
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return tz.indexOf('Europe/')===0 || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz);
    } catch(e){ return false; }
  }
  function setConsent(v){
    if (typeof gtag === 'function') gtag('consent', 'update', { analytics_storage: v });
    try { localStorage.setItem('jm_consent', v); } catch(e){}
    banner.hidden = true;
  }
  if (!saved() && isEuropeTZ()) banner.hidden = false;
  document.getElementById('cbAccept').addEventListener('click', function(){ setConsent('granted'); });
  document.getElementById('cbReject').addEventListener('click', function(){ setConsent('denied'); });
  var cs = document.getElementById('cookieSettings');
  if (cs) cs.addEventListener('click', function(e){ e.preventDefault(); banner.hidden = false; });
})();