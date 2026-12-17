# Meros taqsimoti

Qurʼon, Sunnat va ulamolar ijmoʻi asosida merosni hisoblaydigan oʻzbek tilidagi veb-dastur.

**Sayt:** https://muradjanov-dev.github.io/meros/

## Imkoniyatlar

- Toʻrt mazhab: Hanafiy, Shofiʼiy, Molikiy, Hanbaliy — alohida almashtirgich va solishtirish jadvali. Har mazhabning oʻz linki bor: `#hanafiy`, `#shofiiy`, `#molikiy`, `#hanbaliy`.
- Merosdan oldingi haqlar: dafn xarajatlari, qarzlar, vasiyat (1/3 dan oshmaydi).
- 23 turdagi merosxoʻr va 11 turdagi zavil-arhom.
- Hajb, farz ulushlar, asaba tartibi, avl, radd, Umariya, Akdariya, Muʼodda, Mushtaraka, Molikiya masalalari.
- Homila, bedarak yoʻqolgan (mafqud), xunso — har mazhab qoidasi boʻyicha.
- Munosaxa va birga halok boʻlganlar.
- Har bir ulush yonida dalili (oyat, hadis, ijmoʻ, fiqh kitobi).
- Summalarni dollarda koʻrsatish.

## Tuzilishi

| Fayl | Vazifasi |
|---|---|
| `index.html` | Tayyor sayt (yigʻilgan, bitta fayl) |
| `src/engine.js` | Hisob mexanizmi |
| `src/app.js` | Sahifa skripti |
| `src/head.html` | Sahifa belgilanishi va uslublari |
| `tests/` | Mashhur masalalar boʻyicha testlar |
| `build.sh` | `src/` dan `index.html` ni yigʻadi |

```sh
node tests/test.js && node tests/test2.js   # testlar
./build.sh                                  # index.html ni qayta yigʻish
```

## Eslatma

Dastur taʼlim va dastlabki hisob uchun. Haqiqiy taqsimotdan oldin natijani malakali mufti bilan tekshiring. Hadis raqamlari va manbalar ham mutaxassis tomonidan tekshirilishi kerak.
