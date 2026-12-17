/** Content of the per-niche landing pages (src/pages/[niche].astro). Rates are illustrative examples, not prices. */
export interface Niche {
  slug: string
  /** Footer link label. */
  label: string
  /** <title>, ~60 chars. */
  title: string
  /** Meta description, ~155 chars. */
  description: string
  /** Hero heading: `before` + highlighted `em` + `after`. */
  h1: [before: string, em: string, after: string]
  lead: string
  /** Section heading above the three pains. */
  painsTitle: string
  pains: [string, string][]
  /** Example rates panel: [activity, duration, value]. */
  ratesTitle: string
  rates: [string, string, string][]
  /** Worked month for one person: [activity, quantity, unit, rate per unit]; the total is computed on the page. */
  exampleTitle: string
  example: [string, number, 'h' | 'zi', number][]
  /** A typical day: [moment, what happens]. */
  dayTitle: string
  day: [string, string][]
  faq: [string, string][]
}

export const NICHES: Niche[] = [
  {
    slug: 'after-school',
    label: 'After-school',
    title: 'Pontaj pentru profesorii de after-school | Stafy',
    description: 'Pontaj pe oră pentru after-school: fiecare profesor își trece orele din telefon, iar Stafy calculează plata și scoate raportul lunar în PDF.',
    h1: ['Pontaj pentru profesorii de ', 'after-school', ', fără caiet și fără Excel.'],
    lead: 'Profesorii își pontează orele din telefon, pe grupe și pe activități. Stafy aplică tariful fiecăruia și scoate raportul lunar în PDF, gata de plată.',
    painsTitle: 'Ce se complică într-un after-school.',
    pains: [
      ['Mai mulți profesori, mai multe grupe', 'Un profesor ține teme, altul activități creative, altul engleză. Fiecare își trece orele separat, iar la final trebuie adunate de la toți.'],
      ['Tarife diferite pe activitate', 'Supravegherea se plătește altfel decât un atelier sau o oră de limbi străine. Într-un Excel, tarifele se amestecă ușor.'],
      ['Ore care se schimbă de la o săptămână la alta', 'Un profesor înlocuiește un coleg, o grupă se mută. Fără un loc comun, orele ajung în WhatsApp.'],
    ],
    ratesTitle: 'Exemplu de tarife într-un after-school',
    rates: [['Supraveghere și teme', '120 min', '60 lei/h'], ['Atelier creativ', '60 min', '90 lei/h'], ['Limba engleză', '60 min', '110 lei/h'], ['Înlocuire', '60 min', '80 lei/h']],
    exampleTitle: 'Exemplu: luna unui profesor de after-school',
    example: [['Supraveghere și teme', 48, 'h', 60], ['Atelier creativ', 12, 'h', 90], ['Înlocuire', 6, 'h', 80]],
    dayTitle: 'O zi la after-school',
    day: [['13:00', 'Profesorul pornește cronometrul la supraveghere și teme, din telefon.'], ['16:00', 'Oprește cronometrul. Ora se salvează cu tariful lui pe această activitate.'], ['16:10', 'Un coleg lipsește, așa că profesorul pontează manual înlocuirea, cu ora de început și de sfârșit.'], ['Seara', 'Tu vezi orele zilei în dashboard, fără să fi trecut printr-un caiet sau un grup de WhatsApp.']],
    faq: [
      ['Cum calculez plata profesorilor de after-school pe oră?', 'Înmulțești orele fiecărui profesor cu tariful lui pentru fiecare activitate, apoi aduni totalul lunii. În Stafy definești o dată activitățile și tarifele, iar suma se calculează singură din orele pontate.'],
      ['Pot avea tarife diferite pentru același profesor?', 'Da. Un profesor poate avea un tarif pentru supraveghere și altul pentru atelier. Tariful se fixează în momentul pontajului, deci o schimbare de azi nu modifică luna trecută.'],
      ['Cum țin evidența orelor unui profesor care înlocuiește pe cineva?', 'Profesorul își pontează ora pe activitatea potrivită, cu tariful lui. Dacă a greșit ceva, tu corectezi ora sau tariful, iar corectura rămâne marcată în jurnal.'],
      ['Pot vedea câte ore a lucrat fiecare profesor în luna asta?', 'Da. Dashboardul arată orele și suma de plată pe fiecare om, actualizate pe măsură ce se pontează. Nu aștepți finalul lunii ca să afli totalul.'],
      ['Au nevoie profesorii să instaleze ceva?', 'Nu. Pontează din browserul telefonului, iar dacă vor pot adăuga Stafy pe ecran ca pe o aplicație.'],
    ],
  },
  {
    slug: 'cluburi-sportive',
    label: 'Cluburi sportive',
    title: 'Pontaj pentru antrenorii cluburilor sportive | Stafy',
    description: 'Pontaj pe oră pentru cluburi sportive: antrenorii își trec antrenamentele din telefon, iar Stafy calculează plata și face raportul lunar în PDF.',
    h1: ['Pontaj pentru antrenorii de la ', 'cluburile sportive', ', fără calcule de mână.'],
    lead: 'Antrenorii își pontează antrenamentele din telefon, cu tariful potrivit fiecărei grupe. La final de lună ai suma de plată și raportul în PDF.',
    painsTitle: 'Ce se complică într-un club sportiv.',
    pains: [
      ['Antrenamente pe grupe și pe vârste', 'Copiii mici, juniorii și adulții au tarife diferite. Antrenorii trec orele în mesaje, iar tu le aduni la final.'],
      ['Meciuri, turnee și deplasări', 'Un turneu se plătește altfel decât un antrenament obișnuit. Fără tipuri separate de activitate, nu mai știi ce ai plătit și cum.'],
      ['Antrenori colaboratori', 'Mulți antrenori lucrează pe oră, la mai multe cluburi. Au nevoie de un istoric clar al orelor, ca să știe ce urmează să primească.'],
    ],
    ratesTitle: 'Exemplu de tarife într-un club sportiv',
    rates: [['Antrenament grupă mică', '60 min', '90 lei/h'], ['Antrenament juniori', '90 min', '100 lei/h'], ['Meci sau turneu', 'zi întreagă', '300 lei'], ['Lecție individuală', '60 min', '150 lei/h']],
    exampleTitle: 'Exemplu: luna unui antrenor',
    example: [['Antrenament juniori', 36, 'h', 100], ['Antrenament grupă mică', 16, 'h', 90], ['Meci sau turneu', 2, 'zi', 300]],
    dayTitle: 'O zi la club',
    day: [['17:30', 'Antrenorul pornește cronometrul la antrenamentul juniorilor, de pe telefon.'], ['19:00', 'Îl oprește. Ora se salvează cu tariful acestei grupe.'], ['Sâmbătă', 'La turneu pontează o zi întreagă, cu tariful de turneu, separat de antrenamente.'], ['Seara', 'Tu vezi orele și suma pe antrenor, fără mesaje și fără tabel adunat de mână.']],
    faq: [
      ['Cum calculez plata antrenorilor pe oră?', 'Aduni orele fiecărui antrenor pe tip de activitate și le înmulțești cu tariful lui. În Stafy, antrenorul își pontează ora, iar suma se calculează automat la tariful stabilit.'],
      ['Cum țin evidența orelor antrenorilor colaboratori?', 'Fiecare antrenor are contul lui și își vede orele și istoricul. Tu vezi totalul lunii pe fiecare om și poți descărca raportul în PDF.'],
      ['Pot plăti diferit un turneu și un antrenament obișnuit?', 'Da. Creezi un tip de activitate pentru turneu, cu tariful lui, și îl alegi la pontaj. Rapoartele arată separat fiecare tip.'],
      ['Pot vedea câte ore a lucrat fiecare antrenor în luna asta?', 'Da. Dashboardul arată orele și suma de plată pe fiecare antrenor, actualizate pe măsură ce se pontează.'],
      ['Cum îi plătesc pe antrenorii care vin doar la turnee?', 'Îi inviți în cont ca pe orice antrenor. Ei pontează doar turneele, cu tariful de turneu, iar luna lor arată numai acele ore.'],
    ],
  },
  {
    slug: 'scoli-de-dans',
    label: 'Școli de dans',
    title: 'Pontaj pentru instructorii școlilor de dans | Stafy',
    description: 'Pontaj pe oră pentru școli de dans: instructorii își trec orele din telefon, iar Stafy aplică tariful și scoate raportul lunar în PDF.',
    h1: ['Pontaj pentru instructorii de la ', 'școlile de dans', ', gata la final de lună.'],
    lead: 'Instructorii își trec cursurile, repetițiile și orele private din telefon. Stafy aplică tariful potrivit fiecăreia și îți dă raportul lunar, fără să aduni nimic de mână.',
    painsTitle: 'Ce se complică într-o școală de dans.',
    pains: [
      ['Cursuri, repetiții și ore private', 'Un curs de grup, o repetiție pentru spectacol și o oră privată se plătesc diferit. Într-un tabel simplu, tarifele se încurcă.'],
      ['Instructori care predau mai multe stiluri', 'Același instructor ține latino, hip-hop și dans de nuntă. Fiecare stil poate avea alt tarif.'],
      ['Spectacole și evenimente', 'Pregătirea unui spectacol aduce ore în plus, care trebuie plătite corect și trecute la timp.'],
    ],
    ratesTitle: 'Exemplu de tarife într-o școală de dans',
    rates: [['Curs de grup', '60 min', '100 lei/h'], ['Oră privată', '60 min', '160 lei/h'], ['Repetiție spectacol', '90 min', '90 lei/h'], ['Dans de nuntă', '60 min', '180 lei/h']],
    exampleTitle: 'Exemplu: luna unui instructor de dans',
    example: [['Curs de grup', 40, 'h', 100], ['Oră privată', 10, 'h', 160], ['Repetiție spectacol', 6, 'h', 90]],
    dayTitle: 'O zi la școala de dans',
    day: [['18:00', 'Instructorul pornește cronometrul la cursul de grup, din telefon.'], ['19:00', 'Îl oprește. Ora se salvează cu tariful cursului.'], ['19:15', 'Urmează o oră privată. O pontează separat, cu tariful ei mai mare.'], ['Seara', 'Tu vezi orele pe tip de oră în dashboard, gata de verificat.']],
    faq: [
      ['Cum calculez plata instructorilor de dans pe oră?', 'Înmulțești orele fiecărui instructor cu tariful lui pentru fiecare tip de oră, apoi aduni totalul. În Stafy, instructorul își pontează ora, iar calculul se face automat.'],
      ['Pot avea tarife diferite pentru cursuri și ore private?', 'Da. Definești tipuri de activitate separate, cu tarif propriu, iar instructorul îl alege la pontaj.'],
      ['Ce fac dacă un instructor uită să pontez o oră?', 'Poate adăuga pontajul manual, cu ora de început și de sfârșit. Dacă greșește, tu corectezi pontajul, iar corectura rămâne marcată.'],
      ['Pot vedea câte ore a lucrat fiecare instructor în luna asta?', 'Da. Dashboardul arată orele și suma de plată pe fiecare instructor, actualizate pe măsură ce se pontează.'],
      ['Cum plătesc orele de pregătire a unui spectacol?', 'Creezi un tip de activitate pentru repetiții, cu tariful lui, iar instructorii îl aleg la pontaj. Rapoartele îl arată separat.'],
    ],
  },
  {
    slug: 'meditatori',
    label: 'Meditatori',
    title: 'Pontaj pentru meditatori și centre de meditații | Stafy',
    description: 'Pontaj pe oră pentru centre de meditații: fiecare meditator își trece orele din telefon, iar Stafy calculează plata și face raportul lunar.',
    h1: ['Pontaj pentru ', 'meditatori', ' și centre de meditații, fără hârtii.'],
    lead: 'Meditatorii își pontează orele din telefon, pe materie și pe tip de lecție. Stafy calculează plata fiecăruia și îți dă raportul lunar în PDF.',
    painsTitle: 'Ce se complică într-un centru de meditații.',
    pains: [
      ['Ore individuale și de grupă', 'O oră individuală se plătește altfel decât una de grupă. Meditatorii le trec în felul lor, iar tu le aduni la final.'],
      ['Mai multe materii, mai multe tarife', 'Matematica, româna și engleza pot avea tarife diferite. Pregătirea pentru examen poate avea alt tarif decât lecțiile obișnuite.'],
      ['Ore reprogramate sau anulate', 'Elevii își mută ședințele des. Fără o evidență clară, nu mai știi ce s-a ținut și ce nu.'],
    ],
    ratesTitle: 'Exemplu de tarife într-un centru de meditații',
    rates: [['Meditație individuală', '60 min', '120 lei/h'], ['Meditație de grupă', '90 min', '80 lei/h'], ['Pregătire examen', '120 min', '150 lei/h'], ['Lecție de probă', '30 min', '50 lei']],
    exampleTitle: 'Exemplu: luna unui meditator',
    example: [['Meditație individuală', 44, 'h', 120], ['Meditație de grupă', 12, 'h', 80], ['Pregătire examen', 8, 'h', 150]],
    dayTitle: 'O zi la centrul de meditații',
    day: [['16:00', 'Meditatorul pornește cronometrul la o lecție individuală, din telefon.'], ['17:00', 'O oprește. Ora se salvează cu tariful lecției individuale.'], ['17:30', 'Începe o grupă de pregătire pentru examen. O pontează cu tariful ei.'], ['Seara', 'Tu vezi orele pe tip de lecție în dashboard, fără să aduni nimic de mână.']],
    faq: [
      ['Cum calculez plata meditatorilor pe oră?', 'Înmulțești orele fiecărui meditator cu tariful lui pentru fiecare tip de lecție și aduni totalul lunii. În Stafy, suma se calculează automat din orele pontate.'],
      ['Cum țin evidența orelor colaboratorilor?', 'Fiecare meditator își pontează orele în contul lui și își vede istoricul. Tu vezi totalul lunii pe fiecare om și descarci raportul în PDF.'],
      ['Pot plăti diferit orele individuale și pe cele de grupă?', 'Da. Creezi câte un tip de activitate pentru fiecare, cu tariful lui, iar meditatorul îl alege la pontaj.'],
      ['Pot vedea câte ore a lucrat fiecare meditator în luna asta?', 'Da. Dashboardul arată orele și suma de plată pe fiecare meditator, actualizate pe măsură ce se pontează.'],
      ['Ce fac dacă o lecție se anulează?', 'Meditatorul nu o pontează. Dacă a pontat-o deja, o ștergi sau o corectezi tu, iar modificarea rămâne marcată în jurnal.'],
    ],
  },
]

/** Non-niche landing pages linked from the nav dropdown, the footer and the niche pages: [path, label]. */
export const RESOURCES: [string, string][] = [
  ['/calculator-plata-ore', 'Calculator plată pe oră'],
  ['/stafy-vs-excel', 'Stafy vs Excel'],
]
