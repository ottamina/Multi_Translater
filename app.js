
const translateBtn = document.getElementById('translateBtn');
const sourceText = document.getElementById('sourceText');
const sourceLanguage = document.getElementById('sourceLanguage');
const translationResults = document.getElementById('translationResults');

const API_BASE_URL = window.translationApiUrl?.replace(/\/+$/, '');

if (!API_BASE_URL) {
  translateBtn.disabled = true;
  translateBtn.classList.add('opacity-50', 'cursor-not-allowed');
  document.getElementById('translationUnavailable').hidden = false;
}

async function translateWithDeepL(text, sourceLang, targetLang) {
  const response = await fetch(`${API_BASE_URL}/deepl-translate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      text,
      source_lang: sourceLang,
      target_lang: targetLang
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('DeepL API Hata Detayları:', errorData);
    throw new Error(`DeepL API Hatası: ${errorData.message || 'Bilinmeyen hata'}`);
  }

  const data = await response.json();
  if (!data.translations || !data.translations[0] || !data.translations[0].text) {
    throw new Error('DeepL API yanıtı beklenen formatta değil');
  }
  return data.translations[0].text;
}

const uiTranslations = {
  tr: {
    'page-title': 'MultiTranslater - Çoklu Dil Çeviri Aracı',
    'label-sourceText': 'Çevrilecek Metin',
    'label-sourceLanguage': 'Kaynak Dil',
    'label-targetLanguages': 'Hedef Diller',
    'targetLanguages-desc': '(Birden fazla dil seçebilirsiniz)',
    'btn-translate': 'Çevir',
    'btn-translating': 'Çevriliyor...',
    'success-translate': 'Çeviri başarıyla tamamlandı!',
    'error-translate': 'Çeviri sırasında bir hata oluştu. Lütfen tekrar deneyin.',
    'error-no-text': 'Lütfen çevrilecek bir metin girin.',
    'error-no-lang': 'Lütfen en az bir hedef dil seçin.',
    'copy-success': 'Metin panoya kopyalandı!',
    'btn-copy': 'Metni Kopyala',
    'btn-speak': 'Metni Sesli Oku',
    'speak-error': 'Sesli okuma hatası oluştu',
    'speak-not-supported': 'Tarayıcınız sesli okuma özelliğini desteklemiyor',
    'format-uppercase': 'Büyük Harf',
    'format-lowercase': 'Küçük Harf',
    'format-titlecase': 'Başlık Formatı',
    'format-clear': 'Temizle',
    'char-count': 'karakter,',
    'word-count': 'kelime',
    'btn-close': 'Kapat',
    'contact-title': 'İletişim',
    'sourceText-placeholder': 'Çevirmek istediğiniz metni buraya yazın...',
    'info-title': 'Bilgilendirme',
    'info-desc': 'Bu proje, herkesin genel kullanımına öncelik vererek geliştirilmiştir. Profesyonel kullanım veya hassas içeriklerde yapılan çevirilerin doğruluğu için lütfen alanında yetkin kişilerden kontrol isteyin. Ayrıca bu uygulama, kişisel bir kendini geliştirme projesidir.',
    'tech-title': 'Kullanılan Teknolojiler',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Geliştirici',
    'author-name': 'Osman Teksoy'
  },
  en: {
    'page-title': 'MultiTranslater - Multi-Language Translation Tool',
    'label-sourceText': 'Text to Translate',
    'label-sourceLanguage': 'Source Language',
    'label-targetLanguages': 'Target Languages',
    'targetLanguages-desc': '(You can select multiple languages)',
    'btn-translate': 'Translate',
    'btn-translating': 'Translating...',
    'success-translate': 'Translation completed successfully!',
    'error-translate': 'An error occurred during translation. Please try again.',
    'error-no-text': 'Please enter text to translate.',
    'error-no-lang': 'Please select at least one target language.',
    'copy-success': 'Text copied to clipboard!',
    'btn-copy': 'Copy Text',
    'btn-speak': 'Read Aloud',
    'speak-error': 'Speech error occurred',
    'speak-not-supported': 'Your browser does not support speech synthesis',
    'format-uppercase': 'Uppercase',
    'format-lowercase': 'Lowercase',
    'format-titlecase': 'Title Case',
    'format-clear': 'Clear',
    'char-count': 'characters,',
    'word-count': 'words',
    'btn-close': 'Close',
    'contact-title': 'Contact',
    'sourceText-placeholder': 'Type the text you want to translate here...',
    'info-title': 'Information',
    'info-desc': 'This project prioritizes general public use. For professional use or sensitive content, please have translations reviewed by qualified professionals. This application is also a personal self-improvement project.',
    'tech-title': 'Technologies Used',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Developer',
    'author-name': 'Osman Teksoy'
  },
  es: {
    'page-title': 'MultiTranslater - Herramienta de Traducción Multilingüe',
    'label-sourceText': 'Texto a traducir',
    'label-sourceLanguage': 'Idioma de origen',
    'label-targetLanguages': 'Idiomas de destino',
    'targetLanguages-desc': '(Puede seleccionar varios idiomas)',
    'btn-translate': 'Traducir',
    'btn-translating': 'Traduciendo...',
    'success-translate': 'Traducción completada exitosamente!',
    'error-translate': 'Se produjo un error durante la traducción. Por favor, inténtelo de nuevo.',
    'error-no-text': 'Por favor, ingrese el texto que desea traducir.',
    'error-no-lang': 'Por favor, seleccione al menos un idioma de destino.',
    'copy-success': 'Texto copiado al portapapeles!',
    'btn-copy': 'Copiar Texto',
    'btn-speak': 'Leer en Voz Alta',
    'speak-error': 'Error de lectura en voz alta',
    'speak-not-supported': 'Su navegador no admite síntesis de voz',
    'format-uppercase': 'Mayúsculas',
    'format-lowercase': 'Minúsculas',
    'format-titlecase': 'Título',
    'format-clear': 'Limpiar',
    'char-count': 'caracteres,',
    'word-count': 'palabras',
    'contact-title': 'Contacto',
    'sourceText-placeholder': 'Escribe aquí el texto que deseas traducir...',
    'info-title': 'Información',
    'info-desc': 'Este proyecto prioriza el uso general por parte de todos. Para uso profesional o contenido sensible, pida la revisión de las traducciones por profesionales cualificados. Esta aplicación también es un proyecto personal de autoaprendizaje.',
    'tech-title': 'Tecnologías Utilizadas',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Desarrollador',
    'author-name': 'Osman Teksoy'
  },
  fr: {
    'page-title': 'MultiTranslater - Outil de Traduction Multilingue',
    'label-sourceText': 'Texte à traduire',
    'label-sourceLanguage': 'Langue source',
    'label-targetLanguages': 'Langues cibles',
    'targetLanguages-desc': '(Vous pouvez sélectionner plusieurs langues)',
    'btn-translate': 'Traduire',
    'btn-translating': 'En cours de traduction...',
    'success-translate': 'Traduction terminée avec succès!',
    'error-translate': 'Une erreur est survenue lors de la traduction. Veuillez réessayer.',
    'error-no-text': 'Veuillez entrer le texte à traduire.',
    'error-no-lang': 'Veuillez sélectionner au moins une langue cible.',
    'copy-success': 'Texte copié dans le presse-papiers!',
    'btn-copy': 'Copier le Texte',
    'btn-speak': 'Lire à Haute Voix',
    'speak-error': 'Erreur de lecture vocale',
    'speak-not-supported': 'Votre navigateur ne prend pas en charge la synthèse vocale',
    'format-uppercase': 'Majuscules',
    'format-lowercase': 'Minuscules',
    'format-titlecase': 'Titre',
    'format-clear': 'Effacer',
    'char-count': 'caractères,',
    'word-count': 'mots',
    'contact-title': 'Contact',
    'sourceText-placeholder': 'Tapez ici le texte que vous souhaitez traduire...',
    'info-title': 'Informations',
    'info-desc': "Ce projet privilégie l'utilisation générale par tous. Pour un usage professionnel ou des contenus sensibles, faites vérifier les traductions par des professionnels qualifiés. Cette application est également un projet personnel d'auto-apprentissage.",
    'tech-title': 'Technologies utilisées',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Développeur',
    'author-name': 'Osman Teksoy'
  },
  de: {
    'page-title': 'MultiTranslater - Mehrsprachiges Übersetzungstool',
    'label-sourceText': 'Zu übersetzender Text',
    'label-sourceLanguage': 'Ausgangssprache',
    'label-targetLanguages': 'Zielsprachen',
    'targetLanguages-desc': '(Sie können mehrere Sprachen auswählen)',
    'btn-translate': 'Übersetzen',
    'btn-translating': 'Übersetzung...',
    'success-translate': 'Übersetzung erfolgreich abgeschlossen!',
    'error-translate': 'Es ist ein Fehler während der Übersetzung aufgetreten. Bitte versuchen Sie es erneut.',
    'error-no-text': 'Bitte geben Sie den zu übersetzenden Text ein.',
    'error-no-lang': 'Bitte wählen Sie mindestens eine Zielsprache aus.',
    'copy-success': 'Text in die Zwischenablage kopiert!',
    'btn-copy': 'Text Kopieren',
    'btn-speak': 'Vorlesen',
    'speak-error': 'Sprachfehler aufgetreten',
    'speak-not-supported': 'Ihr Browser unterstützt keine Sprachsynthese',
    'format-uppercase': 'Großbuchstaben',
    'format-lowercase': 'Kleinbuchstaben',
    'format-titlecase': 'Titelformat',
    'format-clear': 'Löschen',
    'char-count': 'Zeichen,',
    'word-count': 'Wörter',
    'contact-title': 'Kontakt',
    'sourceText-placeholder': 'Geben Sie hier den zu übersetzenden Text ein...',
    'info-title': 'Informationen',
    'info-desc': 'Dieses Projekt priorisiert die allgemeine Nutzung. Für professionelle Nutzung oder sensible Inhalte lassen Sie Übersetzungen von qualifizierten Fachleuten prüfen. Diese Anwendung ist außerdem ein persönliches Lernprojekt.',
    'tech-title': 'Verwendete Technologien',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Entwickler',
    'author-name': 'Osman Teksoy'
  },
  ja: {
    'page-title': 'MultiTranslater - 多言語翻訳ツール',
    'label-sourceText': '翻訳するテキスト',
    'label-sourceLanguage': '元の言語',
    'label-targetLanguages': '対象言語',
    'targetLanguages-desc': '(複数の言語を選択できます)',
    'btn-translate': '翻訳',
    'btn-translating': '翻訳中...',
    'success-translate': '翻訳が完了しました!',
    'error-translate': '翻訳中にエラーが発生しました。もう一度お試しください。',
    'error-no-text': '翻訳するテキストを入力してください。',
    'error-no-lang': '少なくとも一つの翻訳先言語を選択してください。',
    'copy-success': 'テキストがクリップボードにコピーされました!',
    'btn-copy': 'テキストをコピー',
    'btn-speak': '音声で読み上げ',
    'speak-error': '音声読み上げエラーが発生しました',
    'speak-not-supported': 'お使いのブラウザは音声合成をサポートしていません',
    'format-uppercase': '大文字',
    'format-lowercase': '小文字',
    'format-titlecase': 'タイトルケース',
    'format-clear': 'クリア',
    'contact-title': '連絡先',
    'sourceText-placeholder': 'ここに翻訳したいテキストを入力してください...',
    'info-title': '情報',
    'info-desc': '本プロジェクトは誰もが一般的に利用できることを優先して開発されています。業務利用や機密性の高い内容については、有資格の専門家による確認を依頼してください。本アプリは自己研鑽のための個人プロジェクトでもあります。',
    'tech-title': '使用技術',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': '開発者',
    'author-name': 'Osman Teksoy',
    'char-count': '文字,',
    'word-count': '単語'
  },
  zh: {
    'page-title': 'MultiTranslater - 多语言翻译工具',
    'label-sourceText': '要翻译的文本',
    'label-sourceLanguage': '源语言',
    'label-targetLanguages': '目标语言',
    'targetLanguages-desc': '(您可以选择多种语言)',
    'btn-translate': '翻译',
    'btn-translating': '翻译中...',
    'success-translate': '翻译完成!',
    'error-translate': '翻译过程中发生错误。请重试。',
    'error-no-text': '请输入要翻译的文本。',
    'error-no-lang': '请至少选择一种目标语言。',
    'copy-success': '文本已复制到剪贴板!',
    'btn-copy': '复制文本',
    'btn-speak': '朗读',
    'speak-error': '语音朗读错误',
    'speak-not-supported': '您的浏览器不支持语音合成',
    'format-uppercase': '大写',
    'format-lowercase': '小写',
    'format-titlecase': '标题格式',
    'format-clear': '清除',
    'contact-title': '联系方式',
    'sourceText-placeholder': '在此输入您要翻译的文本...',
    'info-title': '信息',
    'info-desc': '本项目优先面向大众通用使用。对于专业用途或敏感内容,请让具备资质的专业人士进行复核。本应用也是一个个人的自我提升项目。',
    'tech-title': '使用技术',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': '开发者',
    'author-name': 'Osman Teksoy',
    'char-count': '字符,',
    'word-count': '词'
  },
  ko: {
    'page-title': 'MultiTranslater - 다국어 번역 도구',
    'label-sourceText': '번역할 텍스트',
    'label-sourceLanguage': '원본 언어',
    'label-targetLanguages': '대상 언어',
    'targetLanguages-desc': '(여러 언어를 선택할 수 있습니다)',
    'btn-translate': '번역',
    'btn-translating': '번역중...',
    'success-translate': '번역이 성공적으로 완료되었습니다!',
    'error-translate': '번역 중에 오류가 발생했습니다. 다시 시도해주세요.',
    'error-no-text': '번역할 텍스트를 입력해주세요.',
    'error-no-lang': '최소 하나의 대상 언어를 선택해주세요.',
    'copy-success': '텍스트가 클립보드에 복사되었습니다!',
    'btn-copy': '텍스트 복사',
    'btn-speak': '소리내어 읽기',
    'speak-error': '음성 읽기 오류가 발생했습니다',
    'speak-not-supported': '브라우저가 음성 합성을 지원하지 않습니다',
    'format-uppercase': '대문자',
    'format-lowercase': '소문자',
    'format-titlecase': '타이틀 케이스',
    'format-clear': '지우기',
    'contact-title': '연락처',
    'sourceText-placeholder': '여기에 번역할 텍스트를 입력하세요...',
    'info-title': '안내',
    'info-desc': '본 프로젝트는 누구나 일반적으로 사용할 수 있도록 우선적으로 개발되었습니다. 전문적 용도 또는 민감한 콘텐츠의 번역은 반드시 전문가의 검수를 받으십시오. 또한 이 앱은 개인의 자기 개발 프로젝트입니다.',
    'tech-title': '사용 기술',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': '개발자',
    'author-name': 'Osman Teksoy',
    'char-count': '자,',
    'word-count': '단어'
  },
  ru: {
    'page-title': 'MultiTranslater - Многоязычный Переводчик',
    'label-sourceText': 'Текст для перевода',
    'label-sourceLanguage': 'Исходный язык',
    'label-targetLanguages': 'Языки перевода',
    'targetLanguages-desc': '(Вы можете выбрать несколько языков)',
    'btn-translate': 'Перевести',
    'btn-translating': 'Перевод...',
    'success-translate': 'Перевод завершен успешно!',
    'error-translate': 'Во время перевода произошла ошибка. Пожалуйста, попробуйте еще раз.',
    'error-no-text': 'Пожалуйста, введите текст для перевода.',
    'error-no-lang': 'Пожалуйста, выберите хотя бы один язык перевода.',
    'copy-success': 'Текст скопирован в буфер обмена!',
    'btn-copy': 'Копировать текст',
    'btn-speak': 'Прочитать вслух',
    'speak-error': 'Ошибка чтения текста',
    'speak-not-supported': 'Ваш браузер не поддерживает синтез речи',
    'format-uppercase': 'Заглавные',
    'format-lowercase': 'Строчные',
    'format-titlecase': 'Титульный регистр',
    'format-clear': 'Очистить',
    'contact-title': 'Контакты',
    'sourceText-placeholder': 'Введите здесь текст для перевода...',
    'info-title': 'Информация',
    'info-desc': 'Этот проект ориентирован прежде всего на общее пользование. Для профессионального использования или чувствительного контента просим проверять переводы у квалифицированных специалистов. Это приложение также является личным проектом для саморазвития.',
    'tech-title': 'Используемые технологии',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Разработчик',
    'author-name': 'Osman Teksoy',
    'char-count': 'символов,',
    'word-count': 'слов'
  },
  ar: {
    'page-title': 'MultiTranslater - أداة ترجمة متعددة اللغات',
    'label-sourceText': 'النص المراد ترجمته',
    'label-sourceLanguage': 'اللغة المصدر',
    'label-targetLanguages': 'اللغات المستهدفة',
    'targetLanguages-desc': '(يمكنك اختيار عدة لغات)',
    'btn-translate': 'ترجمة',
    'btn-translating': 'ترجمة...',
    'success-translate': 'تم الترجمة بنجاح!',
    'error-translate': 'حدث خطأ أثناء الترجمة. يرجى المحاولة مرة أخرى.',
    'error-no-text': 'يرجى إدخال النص الذي تريد ترجمته.',
    'error-no-lang': 'يرجى اختيار لغة أداة الترجمة على الأقل.',
    'copy-success': 'تم نسخ النص إلى المنطقة الإرسالية!',
    'btn-copy': 'نسخ النص',
    'btn-speak': 'قراءة بصوت عالي',
    'speak-error': 'حدث خطأ في القراءة الصوتية',
    'speak-not-supported': 'المتصفح الخاص بك لا يدعم التركيب الصوتي',
    'format-uppercase': 'أحرف كبيرة',
    'format-lowercase': 'أحرف صغيرة',
    'format-titlecase': 'حالة العنوان',
    'format-clear': 'مسح',
    'contact-title': 'اتصل بنا',
    'sourceText-placeholder': 'اكتب هنا النص الذي تريد ترجمته...',
    'info-title': 'معلومات',
    'info-desc': 'يركز هذا المشروع على الاستخدام العام للجميع. للاستخدام الاحترافي أو المحتوى الحساس، يُرجى طلب مراجعة الترجمات من مختصين مؤهلين. هذا التطبيق أيضًا مشروع شخصي لتطوير الذات.',
    'tech-title': 'التقنيات المستخدمة',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'المطور',
    'author-name': 'Osman Teksoy',
    'char-count': 'حرف,',
    'word-count': 'كلمة'
  },
  pt: {
    'page-title': 'MultiTranslater - Ferramenta de Tradução Multilíngue',
    'label-sourceText': 'Texto para traduzir',
    'label-sourceLanguage': 'Idioma de origem',
    'label-targetLanguages': 'Idiomas de destino',
    'targetLanguages-desc': '(Você pode selecionar vários idiomas)',
    'btn-translate': 'Traduzir',
    'btn-translating': 'Traduzindo...',
    'success-translate': 'Tradução concluída com sucesso!',
    'error-translate': 'Ocorreu um erro durante a tradução. Por favor, tente novamente mais tarde.',
    'error-no-text': 'Por favor, insira o texto que deseja traduzir.',
    'error-no-lang': 'Por favor, selecione pelo menos um idioma de destino.',
    'copy-success': 'Texto copiado para a área de transferência!',
    'btn-copy': 'Copiar Texto',
    'btn-speak': 'Ler em Voz Alta',
    'speak-error': 'Erro na leitura em voz alta',
    'speak-not-supported': 'Seu navegador não suporta síntese de voz',
    'format-uppercase': 'Maiúsculas',
    'format-lowercase': 'Minúsculas',
    'format-titlecase': 'Título',
    'format-clear': 'Limpar',
    'donate-title': 'Apoie o projeto',
    'donate-desc': 'Precisamos do seu apoio para manter o MultiTranslater gratuito e sem anúncios. Suas doações nos ajudam a cobrir os custos do servidor e adicionar novos recursos.',
    'btn-donate': 'Doar',
    'contact-title': 'Contato',
    'sourceText-placeholder': 'Digite aqui o texto que deseja traduzir...',
    'info-title': 'Informações',
    'info-desc': 'Este projeto prioriza o uso geral por todos. Para uso profissional ou conteúdo sensível, solicite a revisão das traduções por profissionais qualificados. Este aplicativo também é um projeto pessoal de autoaperfeiçoamento.',
    'tech-title': 'Tecnologias Utilizadas',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Desenvolvedor',
    'author-name': 'Osman Teksoy',
    'char-count': 'caracteres,',
    'word-count': 'palavras'
  },
  it: {
    'page-title': 'MultiTranslater - Strumento di Traduzione Multilingue',
    'label-sourceText': 'Testo da tradurre',
    'label-sourceLanguage': 'Lingua di origine',
    'label-targetLanguages': 'Lingue di destinazione',
    'targetLanguages-desc': '(Puoi selezionare più lingue)',
    'btn-translate': 'Traduci',
    'btn-translating': 'Traduzione...',
    'success-translate': 'Traduzione completata con successo!',
    'error-translate': 'Si è verificato un errore durante la traduzione. Per favore riprova più tardi.',
    'error-no-text': 'Per favore inserisci il testo da tradurre.',
    'error-no-lang': 'Per favore seleziona almeno una lingua di destinazione.',
    'copy-success': 'Testo copiato negli appunti!',
    'btn-copy': 'Copia Testo',
    'btn-speak': 'Leggi ad Alta Voce',
    'speak-error': 'Errore nella lettura vocale',
    'speak-not-supported': 'Il tuo browser non supporta la sintesi vocale',
    'format-uppercase': 'Maiuscolo',
    'format-lowercase': 'Minuscolo',
    'format-titlecase': 'Titolo',
    'format-clear': 'Cancella',
    'contact-title': 'Contatto',
    'sourceText-placeholder': 'Digita qui il testo che desideri tradurre...',
    'info-title': 'Informazioni',
    'info-desc': 'Questo progetto dà priorità all\'uso generale da parte di tutti. Per uso professionale o contenuti sensibili, fate verificare le traduzioni da professionisti qualificati. Questa applicazione è anche un progetto personale di auto-miglioramento.',
    'tech-title': 'Tecnologie Utilizzate',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Sviluppatore',
    'author-name': 'Osman Teksoy',
    'char-count': 'caratteri,',
    'word-count': 'parole'
  },
  nl: {
    'page-title': 'MultiTranslater - Meertalige Vertaler',
    'label-sourceText': 'Te vertalen tekst',
    'label-sourceLanguage': 'Bron taal',
    'label-targetLanguages': 'Doeltalen',
    'targetLanguages-desc': '(U kunt meerdere talen selecteren)',
    'btn-translate': 'Vertalen',
    'btn-translating': 'Vertalen...',
    'success-translate': 'Vertaling voltooid!',
    'error-translate': 'Er is een fout opgetreden tijdens het vertalen. Probeer het later opnieuw.',
    'error-no-text': 'Voer de tekst in die u wilt vertalen.',
    'error-no-lang': 'Selecteer ten minste één doeltaal.',
    'copy-success': 'Tekst gekopieerd naar het klembord!',
    'btn-copy': 'Tekst Kopiëren',
    'btn-speak': 'Voorlezen',
    'speak-error': 'Spraakfout opgetreden',
    'speak-not-supported': 'Uw browser ondersteunt geen spraaksynthese',
    'format-uppercase': 'Hoofdletters',
    'format-lowercase': 'Kleine letters',
    'format-titlecase': 'Titelkast',
    'format-clear': 'Wissen',
    'contact-title': 'Contact',
    'sourceText-placeholder': 'Typ hier de tekst die u wilt vertalen...',
    'donate-inactive': 'Bu seçenek henüz aktif değil.',
    'info-title': 'Informatie',
    'info-desc': 'Dit project geeft prioriteit aan algemeen gebruik voor iedereen. Voor professioneel gebruik of gevoelige inhoud, laat vertalingen nakijken door gekwalificeerde professionals. Deze toepassing is ook een persoonlijk zelfverbeteringsproject.',
    'tech-title': 'Gebruikte Technologieën',
    'tech-item-1': 'Tailwind CSS',
    'tech-item-2': 'Font Awesome',
    'tech-item-3': 'AOS (Animate On Scroll)',
    'tech-item-4': 'particles.js',
    'tech-item-5': 'JavaScript (Fetch API)',
    'tech-item-6': 'HTML5 & CSS3',
    'author-label': 'Ontwikkelaar',
    'author-name': 'Osman Teksoy',
    'char-count': 'tekens,',
    'word-count': 'woorden'
  }
};

const languageNames = {
  tr: {
    tr: 'Türkçe', en: 'İngilizce', es: 'İspanyolca', fr: 'Fransızca', de: 'Almanca', ja: 'Japonca', zh: 'Çince', ko: 'Korece', ru: 'Rusça', ar: 'Arapça', pt: 'Portekizce', it: 'İtalyanca', nl: 'Hollandaca'
  },
  en: {
    tr: 'Turkish', en: 'English', es: 'Spanish', fr: 'French', de: 'German', ja: 'Japanese', zh: 'Chinese', ko: 'Korean', ru: 'Russian', ar: 'Arabic', pt: 'Portuguese', it: 'Italian', nl: 'Dutch'
  },
  es: {
    tr: 'Turco', en: 'Inglés', es: 'Español', fr: 'Francés', de: 'Alemán', ja: 'Japonés', zh: 'Chino', ko: 'Coreano', ru: 'Ruso', ar: 'Árabe', pt: 'Portugués', it: 'Italiano', nl: 'Neerlandés'
  },
  fr: {
    tr: 'Turc', en: 'Anglais', es: 'Espagnol', fr: 'Français', de: 'Allemand', ja: 'Japonais', zh: 'Chinois', ko: 'Coréen', ru: 'Russe', ar: 'Arabe', pt: 'Portugais', it: 'Italien', nl: 'Néerlandais'
  },
  de: {
    tr: 'Türkisch', en: 'Englisch', es: 'Spanisch', fr: 'Französisch', de: 'Alemán', ja: 'Japanisch', zh: 'Chinesisch', ko: 'Koreanisch', ru: 'Russisch', ar: 'Arabisch', pt: 'Portugiesisch', it: 'Italienisch', nl: 'Niederländisch'
  },
  ja: {
    tr: 'トルコ語', en: '英語', es: 'スペイン語', fr: 'フランス語', de: 'ドイツ語', ja: '日本語', zh: '中国語', ko: '韓国語', ru: 'ロシア語', ar: 'アラビア語', pt: 'ポルトガル語', it: 'イタリア語', nl: 'オランダ語'
  },
  zh: {
    tr: '土耳其语', en: '英语', es: '西班牙语', fr: '法语', de: '德语', ja: '日语', zh: '中文', ko: '韩语', ru: '俄语', ar: '阿拉伯语', pt: '葡萄牙语', it: '意大利语', nl: '荷兰语'
  },
  ko: {
    tr: '터키어', en: '영어', es: '스페인어', fr: '프랑스어', de: '독일어', ja: '일본어', zh: '중국어', ko: '한국어', ru: '러시아어', ar: '아랍어', pt: '포르투갈어', it: '이탈리아어', nl: '네덜란드어'
  },
  ru: {
    tr: 'Турецкий', en: 'Английский', es: 'Испанский', fr: 'Французский', de: 'Немецкий', ja: 'Японский', zh: 'Китайский', ko: 'Корейский', ru: 'Русский', ar: 'Арабский', pt: 'Португальский', it: 'Итальянский', nl: 'Голландский'
  },
  ar: {
    tr: 'التركية', en: 'الإنجليزية', es: 'الإسبانية', fr: 'الفرنسية', de: 'الألمانية', ja: 'اليابانية', zh: 'الصينية', ko: 'الكورية', ru: 'الروسية', ar: 'العربية', pt: 'البرتغالية', it: 'الإيطالية', nl: 'الهولندية'
  },
  pt: {
    tr: 'Turco', en: 'Inglês', es: 'Espanhol', fr: 'Francês', de: 'Alemão', ja: 'Japonês', zh: 'Chinês', ko: 'Coreano', ru: 'Russo', ar: 'Árabe', pt: 'Português', it: 'Italiano', nl: 'Holandês'
  },
  it: {
    tr: 'Turco', en: 'Inglese', es: 'Spagnolo', fr: 'Francese', de: 'Tedesco', ja: 'Giapponese', zh: 'Cinese', ko: 'Coreano', ru: 'Russo', ar: 'Arabo', pt: 'Portoghese', it: 'Italiano', nl: 'Olandese'
  },
  nl: {
    tr: 'Turks', en: 'Engels', es: 'Spaans', fr: 'Frans', de: 'Duits', ja: 'Japans', zh: 'Chinees', ko: 'Koreaans', ru: 'Russisch', ar: 'Arabisch', pt: 'Portugees', it: 'Italiaans', nl: 'Nederlands'
  }
};

const languageCodes = ['tr', 'en', 'es', 'fr', 'de', 'ja', 'zh', 'ko', 'ru', 'ar', 'pt', 'it', 'nl'];

function updateLanguageOptions(lang) {
  const names = languageNames[lang] || languageNames['en'];
  const sourceSelect = document.getElementById('sourceLanguage');
  const selectedValue = sourceSelect.value;
  sourceSelect.innerHTML = '';
  languageCodes.forEach(code => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = names[code];
    sourceSelect.appendChild(opt);
  });
  if (languageCodes.includes(selectedValue)) {
    sourceSelect.value = selectedValue;
  }
  languageCodes.forEach(code => {
    const label = document.querySelector(`label[for='${code}']`);
    if (label) label.textContent = names[code];
  });
}

function updateUITexts(lang) {
  const t = uiTranslations[lang] || uiTranslations['en'];
  document.getElementById('pageTitle').textContent = t['page-title'];
  document.getElementById('label-sourceText').textContent = t['label-sourceText'];
  document.getElementById('label-sourceLanguage').textContent = t['label-sourceLanguage'];
  document.getElementById('label-targetLanguages').textContent = t['label-targetLanguages'];
  document.getElementById('targetLanguages-desc').textContent = t['targetLanguages-desc'];
  document.getElementById('btn-translate').textContent = t['btn-translate'];
  const donateTitleEl = document.getElementById('donate-title');
  if (donateTitleEl) donateTitleEl.textContent = t['donate-title'];
  const donateDescEl = document.getElementById('donate-desc');
  if (donateDescEl) donateDescEl.textContent = t['donate-desc'].replace('yeni özellikler eklememize', 'yeni projeler geliştirmemize');
  const donateBtnTextEl = document.getElementById('btn-donate');
  if (donateBtnTextEl) donateBtnTextEl.textContent = t['btn-donate'];
  document.getElementById('contact-title').textContent = t['contact-title'];
  document.getElementById('sourceText').placeholder = t['sourceText-placeholder'];
  const infoTitle = document.getElementById('info-title');
  if (infoTitle) infoTitle.textContent = t['info-title'];
  const infoDesc = document.getElementById('info-desc');
  if (infoDesc) infoDesc.textContent = t['info-desc'];
  const techTitle = document.getElementById('tech-title');
  if (techTitle) techTitle.textContent = t['tech-title'];
  const techIds = [
    ['tech-item-1-txt', 'tech-item-1'],
    ['tech-item-2-txt', 'tech-item-2'],
    ['tech-item-3-txt', 'tech-item-3'],
    ['tech-item-4-txt', 'tech-item-4'],
    ['tech-item-5-txt', 'tech-item-5'],
    ['tech-item-6-txt', 'tech-item-6']
  ];
  techIds.forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el && t[key]) el.textContent = t[key];
  });
  const authorLabel = document.getElementById('author-label');
  if (authorLabel) authorLabel.textContent = `${t['author-label']}:`;
  const authorName = document.getElementById('author-name');
  if (authorName) authorName.textContent = t['author-name'];
  updateLanguageOptions(lang);
  const formatUppercase = document.getElementById('formatUppercase');
  if (formatUppercase && t['format-uppercase']) formatUppercase.title = t['format-uppercase'];
  const formatLowercase = document.getElementById('formatLowercase');
  if (formatLowercase && t['format-lowercase']) formatLowercase.title = t['format-lowercase'];
  const formatTitleCase = document.getElementById('formatTitleCase');
  if (formatTitleCase && t['format-titlecase']) formatTitleCase.title = t['format-titlecase'];
  const clearText = document.getElementById('clearText');
  if (clearText && t['format-clear']) clearText.title = `${t['format-clear']} (Ctrl+K)`;
  updateCharCount();
}

const uiLanguageSelect = document.getElementById('uiLanguage');
uiLanguageSelect.addEventListener('change', (e) => {
  localStorage.setItem('uiLang', e.target.value);
  location.reload();
});

window.addEventListener('DOMContentLoaded', () => {
  let browserLang = localStorage.getItem('uiLang') || (navigator.language || 'en').split('-')[0];
  if (!uiTranslations[browserLang]) browserLang = 'en';
  uiLanguageSelect.value = browserLang;
  updateUITexts(browserLang);
});

AOS.init({
  duration: 800,
  once: true
});

particlesJS('particles-js', {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: '#3b82f6' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: false },
    size: { value: 3, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#3b82f6',
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 2,
      direction: 'none',
      random: false,
      straight: false,
      out_mode: 'out',
      bounce: false
    }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'repulse' },
      onclick: { enable: true, mode: 'push' },
      resize: true
    }
  },
  retina_detect: true
});

function showNotification(messageKey, type = 'info') {
  const lang = document.getElementById('uiLanguage').value;
  const t = uiTranslations[lang] || uiTranslations['en'];
  const message = t[messageKey] || messageKey;
  const notification = document.createElement('div');
  notification.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-y-0 opacity-100 ${type === 'error' ? 'bg-red-500' :
      type === 'success' ? 'bg-green-500' :
        'bg-blue-500'
    } text-white z-50`;
  notification.textContent = message;
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.style.transform = 'translateY(100%)';
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function getBtnText(state = 'default') {
  const lang = document.getElementById('uiLanguage').value;
  const t = uiTranslations[lang] || uiTranslations['en'];
  if (state === 'loading') {
    return `<i class="fas fa-spinner fa-spin"></i><span>${t['btn-translating']}</span>`;
  }
  return `<i class="fas fa-language"></i><span>${t['btn-translate']}</span>`;
}

function updateCharCount() {
  const text = sourceText.value;
  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCountEl = document.getElementById('charCount');
  if (charCountEl) {
    const lang = document.getElementById('uiLanguage').value;
    const t = uiTranslations[lang] || uiTranslations['en'];
    charCountEl.textContent = `${charCount} ${t['char-count']} ${wordCount} ${t['word-count']}`;
  }
}

sourceText.addEventListener('input', updateCharCount);
sourceText.addEventListener('paste', () => setTimeout(updateCharCount, 10));

function toTitleCase(str) {
  return str.replace(/\w\S*/g, (txt) => {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

document.getElementById('formatUppercase')?.addEventListener('click', () => {
  const start = sourceText.selectionStart;
  const end = sourceText.selectionEnd;
  const selectedText = sourceText.value.substring(start, end);
  if (selectedText) {
    sourceText.value = sourceText.value.substring(0, start) + selectedText.toUpperCase() + sourceText.value.substring(end);
    sourceText.setSelectionRange(start, start + selectedText.length);
  } else {
    sourceText.value = sourceText.value.toUpperCase();
  }
  updateCharCount();
  sourceText.focus();
});

document.getElementById('formatLowercase')?.addEventListener('click', () => {
  const start = sourceText.selectionStart;
  const end = sourceText.selectionEnd;
  const selectedText = sourceText.value.substring(start, end);
  if (selectedText) {
    sourceText.value = sourceText.value.substring(0, start) + selectedText.toLowerCase() + sourceText.value.substring(end);
    sourceText.setSelectionRange(start, start + selectedText.length);
  } else {
    sourceText.value = sourceText.value.toLowerCase();
  }
  updateCharCount();
  sourceText.focus();
});

document.getElementById('formatTitleCase')?.addEventListener('click', () => {
  const start = sourceText.selectionStart;
  const end = sourceText.selectionEnd;
  const selectedText = sourceText.value.substring(start, end);
  if (selectedText) {
    sourceText.value = sourceText.value.substring(0, start) + toTitleCase(selectedText) + sourceText.value.substring(end);
    sourceText.setSelectionRange(start, start + selectedText.length);
  } else {
    sourceText.value = toTitleCase(sourceText.value);
  }
  updateCharCount();
  sourceText.focus();
});

document.getElementById('clearText')?.addEventListener('click', () => {
  sourceText.value = '';
  updateCharCount();
  sourceText.focus();
});

function applyTheme(theme) {
  const body = document.body;
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  if (theme === 'dark') {
    body.classList.add('dark');
    iconSun?.classList.remove('active');
    iconMoon?.classList.add('active');
  } else {
    body.classList.remove('dark');
    iconMoon?.classList.remove('active');
    iconSun?.classList.add('active');
  }
}

const themeToggleBtn = document.getElementById('themeToggle');
(function () {
  const stored = localStorage.getItem('theme');
  applyTheme(stored || 'light');
})();
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark');
    const nextTheme = isDark ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    themeToggleBtn.classList.add('animate-pulse');
    setTimeout(() => themeToggleBtn.classList.remove('animate-pulse'), 300);
  });
}

// ÇEVİRİ FONKSİYONU
translateBtn.addEventListener('click', async () => {
  const text = sourceText.value.trim();
  const sourceLang = sourceLanguage.value;
  const selectedLanguages = Array.from(document.querySelectorAll('.language-checkbox:checked')).map(cb => cb.value);

  if (!text) {
    showNotification('error-no-text', 'error');
    return;
  }

  if (selectedLanguages.length === 0) {
    showNotification('error-no-lang', 'error');
    return;
  }

  translateBtn.disabled = true;
  translateBtn.innerHTML = getBtnText('loading');
  translationResults.innerHTML = '';

  try {
    const translations = await Promise.all(
      selectedLanguages.map(async (targetLang) => {
        try {
          const translatedText = await translateWithDeepL(text, sourceLang, targetLang);
          return { targetLang, translatedText, success: true };
        } catch (error) {
          console.error(`${targetLang} çevirisi başarısız:`, error);
          return { targetLang, error: error.message, success: false };
        }
      })
    );

    const lang = document.getElementById('uiLanguage').value;
    const t = uiTranslations[lang] || uiTranslations['en'];
    const names = languageNames[lang] || languageNames['en'];

    translations.forEach(({ targetLang, translatedText, error, success }) => {
      const card = document.createElement('div');
      card.className = 'bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-[1.02]';
      card.setAttribute('data-aos', 'fade-up');

      if (success) {
        card.innerHTML = `
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold text-blue-600">${names[targetLang]}</h3>
            <div class="flex gap-2">
              <button class="copy-btn text-blue-500 hover:text-blue-700 transition" onclick="copyToClipboard('${targetLang}')">
                <i class="fas fa-copy"></i>
              </button>
              <button class="speak-btn text-green-500 hover:text-green-700 transition" onclick="speakText('${targetLang}')">
                <i class="fas fa-volume-up"></i>
              </button>
            </div>
          </div>
          <p class="text-gray-700 whitespace-pre-wrap" id="translation-${targetLang}"></p>
        `;
        card.querySelector('p').textContent = translatedText;
      } else {
        card.innerHTML = `
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold text-red-600">${names[targetLang]}</h3>
          </div>
          <p class="text-red-500">${t['error-translate']}</p>
        `;
      }

      translationResults.appendChild(card);
    });

    AOS.refresh();
    if (translations.some(translation => translation.success)) {
      showNotification('success-translate', 'success');
    } else {
      showNotification('error-translate', 'error');
    }
  } catch (error) {
    console.error('Çeviri hatası:', error);
    showNotification('error-translate', 'error');
  } finally {
    translateBtn.disabled = false;
    translateBtn.innerHTML = getBtnText();
  }
});

// KOPYALAMA FONKSİYONU
window.copyToClipboard = function (langCode) {
  const textElement = document.getElementById(`translation-${langCode}`);
  if (textElement) {
    navigator.clipboard.writeText(textElement.textContent).then(() => {
      showNotification('copy-success', 'success');
    }).catch(err => {
      console.error('Kopyalama hatası:', err);
    });
  }
};

// SESLİ OKUMA FONKSİYONU
window.speakText = function (langCode) {
  const textElement = document.getElementById(`translation-${langCode}`);
  if (!textElement) return;

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textElement.textContent);
    utterance.lang = langCode;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  } else {
    showNotification('speak-not-supported', 'error');
  }
}
