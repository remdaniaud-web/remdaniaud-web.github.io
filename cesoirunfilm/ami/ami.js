'use strict';
const PS = 'https://play.google.com/store/apps/details?id=com.cesoirunfilm.app';
const T = {   // conseillé par, on te conseille, invitation, ouvrir, installer, explication, pas Android
  fr: ['Conseillé par {n}', 'On te conseille', '{n} t\'invite', 'Ouvrir dans l\'appli', 'Installer l\'appli (gratuite)', 'Après l\'installation, touche à nouveau le lien reçu.', 'L\'appli existe seulement sur Android : ouvre ce lien sur un téléphone Android.'],
  en: ['Recommended by {n}', 'Recommended for you', '{n} is inviting you', 'Open in the app', 'Install the app (free)', 'After installing, tap the link you received again.', 'The app is only on Android: open this link on an Android phone.'],
  es: ['Recomendado por {n}', 'Te recomiendan', '{n} te invita', 'Abrir en la app', 'Instalar la app (gratis)', 'Después de instalarla, vuelve a tocar el enlace recibido.', 'La app solo existe en Android: abre este enlace en un teléfono Android.'],
  de: ['Empfohlen von {n}', 'Eine Empfehlung für dich', '{n} lädt dich ein', 'In der App öffnen', 'App installieren (kostenlos)', 'Tippe nach der Installation noch einmal auf den Link.', 'Die App gibt es nur für Android: Öffne den Link auf einem Android-Handy.'],
  it: ['Consigliato da {n}', 'Ti consigliano', '{n} ti invita', 'Apri nell\'app', 'Installa l\'app (gratis)', 'Dopo l\'installazione, tocca di nuovo il link ricevuto.', 'L\'app esiste solo su Android: apri questo link su un telefono Android.'],
  pt: ['Recomendado por {n}', 'Uma recomendação para você', '{n} convidou você', 'Abrir no app', 'Instalar o app (grátis)', 'Depois de instalar, toque de novo no link recebido.', 'O app só existe para Android: abra este link em um celular Android.'],
  tr: ['{n} öneriyor', 'Sana bir öneri', '{n} seni davet ediyor', 'Uygulamada aç', 'Uygulamayı yükle (ücretsiz)', 'Yükledikten sonra gelen bağlantıya tekrar dokun.', 'Uygulama yalnızca Android\'de var: bu bağlantıyı bir Android telefonda aç.'],
  id: ['Direkomendasikan oleh {n}', 'Rekomendasi untukmu', '{n} mengundangmu', 'Buka di aplikasi', 'Pasang aplikasi (gratis)', 'Setelah memasang, ketuk lagi tautan yang kamu terima.', 'Aplikasi ini hanya ada di Android: buka tautan ini di ponsel Android.'],
  hi: ['{n} की सलाह', 'आपके लिए एक सलाह', '{n} आपको बुला रहे हैं', 'ऐप में खोलें', 'ऐप इंस्टॉल करें (मुफ़्त)', 'इंस्टॉल करने के बाद मिले हुए लिंक पर फिर से टैप करें।', 'यह ऐप सिर्फ़ Android पर है: यह लिंक किसी Android फ़ोन पर खोलें।'],
  ja: ['{n}さんのおすすめ', 'あなたへのおすすめ', '{n}さんからの招待', 'アプリで開く', 'アプリをインストール(無料)', 'インストール後、届いたリンクをもう一度タップしてください。', 'このアプリはAndroid専用です。Androidスマートフォンでリンクを開いてください。']
};
const NOM = { fr: 'Ce soir, un film', en: 'Tonight, a movie', es: 'Esta noche, una peli', de: 'Heute Abend, ein Film', it: 'Stasera, un film', pt: 'Hoje à noite, um filme', tr: 'Bu akşam, bir film', id: 'Malam ini, nonton film', hi: 'आज रात, एक फ़िल्म', ja: '今夜、映画を' };
const lg = (navigator.languages || [navigator.language || 'en']).map(l => l.slice(0, 2).replace('in', 'id')).find(l => T[l]) || 'en', L = T[lg], $ = i => document.getElementById(i);
document.documentElement.lang = lg; document.title = $('ti').textContent = NOM[lg];
const p = new URLSearchParams(location.hash.slice(1, 1500)), court = (k, n) => [...(p.get(k) || '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim()].slice(0, n).join('');
const nom = court('n', 20), titre = court('ti', 120), mot = court('m', 140), affiche = p.get('p') || '', inv = p.has('a');
if (inv && nom) $('de').textContent = L[2].replace('{n}', () => nom);
else if (titre) { $('de').textContent = nom ? L[0].replace('{n}', () => nom) : L[1]; $('ti').textContent = titre; }
if (mot) { $('mo').textContent = mot; $('mo').hidden = false; }
if (!inv && /^\/[A-Za-z0-9]{5,60}\.(jpg|png)$/.test(affiche)) { $('p').className = ''; $('p').src = 'https://image.tmdb.org/t/p/w342' + affiche; }
$('ps').textContent = L[4]; $('ps').href = PS; $('ou').textContent = L[3]; $('ex').textContent = L[5];
if (/Android/i.test(navigator.userAgent)) {
  // seuls les champs connus repartent vers l'appli ; lien d'une appli de test (x) : on laisse Android trouver l'appli installée
  const o = new URLSearchParams(); for (const k of ['a', 'c', 'n', 'k', 'i', 'ti', 'p', 'm']) if (p.has(k)) o.set(k, p.get(k));
  $('ou').href = 'intent://ami?' + o + '#Intent;scheme=cesoirunfilm;' + (p.has('x') ? '' : 'package=com.cesoirunfilm.app;') + 'S.browser_fallback_url=' + encodeURIComponent(PS) + ';end';
  if (!p.size && ![...p].length) $('ou').hidden = true;
} else { $('ou').hidden = true; $('ex').textContent = L[6]; }
