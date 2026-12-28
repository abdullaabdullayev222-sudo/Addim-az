/* Addım — italyan dili üçün cavabdan sonrakı qrammatika izahı.
   Pulsuz: yalnız səhv cavabda, bir qısa izah. Premium: düz də, səhv də — dərsin qaydası + cümlədəki 3-ə qədər quruluşun geniş izahı. */
(function () {
  const A = () => window.__A, P = () => !!(A() && A().isPrem()), E = s => A().esc(String(s == null ? '' : s));
  const fmt = s => E(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/«(.+?)»/g, '<b lang="it">«$1»</b>');
  const PART = "[a-z_]+(?:ato|ata|ati|ate|uto|uta|uti|ute|ito|ita|iti|ite)";
  const IRR = "(?:fatto|detto|visto|preso|letto|scritto|messo|chiuso|aperto|risposto|chiesto|perso|scelto|bevuto|stato|stata|stati|state|nato|nata|nati|nate|rimasto|rimasta|venuto|venuta|venuti|morto|successo|vissuto|cresciuto|conosciuto|saputo)";
  // [açar, test(s, w), qısa, geniş]
  const R = [
    ['farcela', s => /\b(ce l'ho fatta|ce l'hai fatta|ce l'ha fatta|ce l'abbiamo fatta|ce la (faccio|fai|fa|facciamo|fate|fanno|faro_|farai|fara_|faremo|puoi fare)|farcela|me ne (vado|sono)|te ne vai|se n'e_|se ne (va|vanno|sta|sono)|ce ne andiamo|ve ne andate|andarsene|andartene|andiamocene|vattene|me la cavo|te la cavi|se l'e_ (cavata|presa)|non te la prendere|(me|te) la sent[oi]|se la prende|te la prendi|ci metto|ci metti|ci tengo|ci tieni|c'entr[ao]|ci vuole|ci vogliono)\b/.test(s),
      'Əvəzlikli fel: «ce la faccio» (bacarıram), «me ne vado» (gedirəm), «me la cavo» (öhdəsindən gəlirəm) — bütöv öyrənilir.',
      'Əvəzlikli fellərdə əvəzliklər felin mənasını dəyişir və ayrıca tərcümə olunmur: farcela — bacarmaq (ce la faccio, keçmişdə ce l’ho fatta), andarsene — çıxıb getmək (me ne vado, se n’è andato), cavarsela — öhdəsindən gəlmək (me la cavo), prendersela — inciyib hirslənmək, tenerci — önəm vermək (ci tengo). «ci vuole» ümumi vaxtı, «ci metto» konkret adamın sərf etdiyi vaxtı bildirir.'],
    ['congpast', s => /\bche\s+(?:[a-z_']+\s+){0,4}(sia|siano|siate|siamo|abbia|abbiano|abbiate|abbiamo)\s+(?:gia_\s+|mai\s+)?([a-z_]+(?:at[oaie]|ut[oaie]|it[oaie])|detto|fatto|visto|perso|letto|successo|stat[oaie]|offeso|chiuso|preso|scritto|messo)\b/.test(s) && !/\bsia malat[oa]\b/.test(s) && /\b(penso|credo|spero|dubito|pare|puo_ darsi|peccato|dispiace|felice|contento|strano|possibile|bello|sembra|temo|presume)\b/.test(s),
      'Congiuntivo passato: rəy indidir, hadisə bitib — «credo che sia partito».',
      'Congiuntivo passato = abbia / sia + feli sifət. Fikir indi bildirilir, hadisə isə artıq bitib: «Credo che abbiano capito», «Penso che Marco sia partito». Köməkçi fel passato prossimo-dakı kimi seçilir: hərəkət və refleksiv fellər essere ilə. Baş cümlə keçmişdə olsa, forma dəyişir: «Credevo che fosse partito».'],
    ['congimp', s => (s = s.replace(/\b(disse|dissero|scrisse|scrissero|visse|vissero|lesse|resse)\b/g, ' ')) && !/\bse\s/.test(s) && /\b(fossi|fosse|fossimo|fossero|aveste|avessi|avesse|avessimo|avessero|facessi|facesse|sapessi|stesse|andasse|venissi|venisse|potesse|[a-z_]+(?:assi|asse|assero|essero|issi|isse|issero|assimo|essimo|issimo che))\b/.test(s) && /\b(che|magari|chi|dove|quanto|bench|sebbene|cosa|come|qualora|perche_|benche_|nonostante|dovunque)\b/.test(s) && !/\b(classi|bassi|bassa|tasse|passi|asse|casse|masse|classe|grassi|interesse|stesse cose)\b/.test(s),
      'Congiuntivo imperfetto: baş cümlə keçmişdə və ya «vorrei» dir — «pensavo che fosse», «vorrei che venissi».',
      'Baş cümlə keçmişdədirsə (pensavo, volevo, credevo, sembrava) və ya «vorrei, mi piacerebbe» dirsə, «che» dən sonra congiuntivo imperfetto gəlir: «Pensavo che fosse facile», «Vorrei che tu venissi». Forma: -assi, -essi, -issi; qaydasız: fossi, avessi, facessi, dicessi, stessi, dessi. Hadisə daha əvvəl olubsa — trapassato: «Credevo che fosse già partito». «Magari» və «come se» də bu formanı tələb edir.'],
    ['doveper', s => /\b(va|vanno|andra_|andranno|andrebbe|andrebbero|andava)\s+(compilat[oaie]|rispettat[oaie]|cambiat[oaie]|detto|mangiat[oaie]|consegnat[oaie]|affrontat[oaie]|tenut[oaie]|interpretat[oaie]|servit[oaie]|corrett[oaie]|presentat[oaie]|usat[oaie]|difes[oaie]|comunicat[oaie]|spezzat[oaie]|firmat[oaie]|fatt[oaie])\b/.test(s),
      'andare + feli sifət: nəyinsə edilməli olduğunu bildirir — «va compilato» (doldurulmalıdır).',
      '«andare + feli sifət» zərurət bildirən passivdir: «Il modulo va compilato» = «deve essere compilato». Feli sifət mübtəda ilə uyğunlaşır: le regole vanno rispettate. Yalnız sadə zamanlarda işlənir: va, vanno, andrà, andrebbe, andava. Müqayisə et: «viene compilato» — doldurulur (proses), «va compilato» — doldurulmalıdır.'],
    ['caus', s => /\b(faccio|fai|fa|facciamo|fanno|fatto|fatta|fatti|fammi|farmi|far|farsi|lasciano|lascialo|lascia)\s+(?:[a-z_']+\s+)?(riparare|vedere|tagliare|sapere|aspettare|ridere|mangiare|arrabbiare|portare|uscire|parlare|riscrivere|crescere|dormire|piangere)\b/.test(s),
      'fare + məsdər — etdirmək: «faccio riparare la macchina» (maşını təmir etdirirəm).',
      '«fare + məsdər» başqasına etdirməyi bildirir, azərbaycanca «-dır, -t» şəkilçisinin qarşılığıdır: far riparare (təmir etdirmək), far vedere (göstərmək), far ridere (güldürmək), far sapere (xəbər vermək). «farsi + məsdər» özün üçün etdirməkdir: «Mi faccio tagliare i capelli». «lasciare + məsdər» icazə verməkdir: «Lascialo parlare».'],
    ['infpass', s => /\b(dopo|di|per|senza)\s+(aver|averl[oaie]|avermi|averti|averci|essersi)\s+[a-z_]+\b/.test(s) || /\b(dopo|di|per|senza)\s+essere\s+(?!malat|puntual)[a-z_]+(?:at|ut|it)[oaie]\b/.test(s) || /\bdopo\s+averci\b/.test(s),
      'Keçmiş məsdər: dopo / di / per + aver(e), essere + feli sifət — «dopo aver cenato».',
      'Keçmiş məsdər = avere / essere + feli sifət. Əsas hərəkətdən əvvəl bitmiş işi göstərir və yalnız eyni şəxs olanda işlənir: «Dopo aver cenato, sono uscito», «Dopo essere arrivata, ha telefonato», «Ti ringrazio di avermi aiutato», «multato per aver parcheggiato qui». Şəxslər fərqlidirsə: «dopo che Marco ha cenato, io sono uscito».'],
    ['remoto', s => /\b(fu|furono|ebbe|ebbero|disse|dissero|fece|fecero|venne|vennero|prese|presero|nacque|visse|vissero|mise|scrisse|vide|rispose|chiuse|chiese|vinse|volle|divenne|conobbe|cadde|distrusse|ruppe|decise|scoppio_|mori_|parti_|usci_|apri_|dormi_|fini_|senti_|costrui_|tradi_|mi preoccupai|evitammo|[a-z_]{3,}(?:arono|erono|irono))\b/.test(s) || /\b(lui|re|principe|romolo|cesare|gente|ragazza|lupo|vesuvio|augusto|roma|garibaldi|dante|giorno|si|e|non|mi|gli|le|poi)\s+[a-z]{3,}o_\b/.test(s) && !/\b(pero_|cio_|puo_|[a-z]+ro_)\b/.test(s),
      'Passato remoto: uzaq, bitmiş keçmiş — tarix, nağıl və ədəbiyyatda («disse», «andò»).',
      'Passato remoto uzaq və bu günlə əlaqəsiz keçmişi bildirir; tarixdə, nağıllarda, romanlarda işlənir. Qaydalı: parlò, credé / credette, dormì; parlarono, dormirono. Çox fel qaydasızdır, amma yalnız io, lui, loro formaları dəyişir: dire — dissi, disse, dissero; fare — feci, fece; essere — fui, fu, furono; avere — ebbi, ebbe. Gündəlik danışıqda, xüsusən şimalda, əvəzinə passato prossimo işlədilir.'],
    ['ipot', s => /\bse\s+(fossi|fosse|fossimo|foste|fossero|avessi|avesse|avessimo|potessi|sapessi|[a-z_]+(?:assi|essi|issi|asse|esse|isse|assimo|essimo))\b/.test(s),
      'Xəyali şərt: «se» + congiuntivo imperfetto, nəticə hissəsi — condizionale.',
      'Xəyali şərt (periodo ipotetico): şərt hissəsində «se» + congiuntivo imperfetto (fossi, avessi, parlassi), nəticədə condizionale (farei, andrei). «Se avessi tempo, viaggerei» — Vaxtım olsaydı, səyahət edərdim. Diqqət: «se» dən sonra heç vaxt condizionale gəlmir — «se avrei» səhvdir.'],
    ['condpass', s => /\b(avrei|avresti|avrebbe|avremmo|avreste|avrebbero|sarei|saresti|sarebbe|saremmo|sareste|sarebbero)\s+([a-z_]+(?:ato|uto|ito|ata|uta|ita|ati|iti|uti)|stato|stata|fatto|detto|voluto|dovuto|potuto)\b/.test(s),
      'Condizionale passato: keçmişdə baş verməmiş iş — «avrei fatto» (edərdim, amma etmədim).',
      'Condizionale passato = avere / essere condizionale-də + feli sifət: avrei dovuto (etməli idim), sarei venuto (gələrdim). Keçmişdəki peşmanlıq, baş verməmiş nəticə və keçmişdə gələcək üçün işlənir: «Ha detto che sarebbe venuto» — gələcəyini dedi.'],
    ['congv', s => /\b(che|benche_|sebbene|affinche_|purche_|prima che|a meno che|senza che|nonostante)\s+(?:[a-z_']+\s+){0,2}(sia|siano|abbia|abbiano|vada|vadano|venga|vengano|faccia|facciano|possa|possano|debba|stia|sappia|dica|piova|[a-z_]+(?:iamo|iate))\b/.test(s) || /\b(penso|credo|spero|voglio|dubito|temo|preferisco)\s+che\b/.test(s),
      'Congiuntivo: fikir, istək, hiss və «benché, affinché» kimi bağlayıcılardan sonra «che» + congiuntivo gəlir.',
      'Congiuntivo presente — fikir (penso che, credo che), istək (voglio che, spero che), hiss (sono contento che, mi dispiace che), şəxssiz ifadələr (è importante che) və bağlayıcılardan (benché, affinché, prima che, purché) sonra işlənir. Forma: -are → -i (parli), -ere / -ire → -a (prenda, dorma); qaydasız: sia, abbia, vada, venga, faccia. «Penso che sia vero», heç vaxt «penso che è vero» yox.'],
    ['trap', s => new RegExp("\\b(avevo|avevi|aveva|avevamo|avevate|avevano|ero|eri|era|eravamo|eravate|erano)\\s+(?:gia_\\s+|mai\\s+|appena\\s+)?(" + PART + "|" + IRR + ")\\b").test(s),
      'Trapassato prossimo: keçmişdəki başqa bir hadisədən də əvvəl baş vermiş iş — «avevo già mangiato».',
      'Trapassato prossimo = avere / essere imperfetto-da (avevo, ero) + feli sifət. Keçmişdəki bir andan əvvəl bitmiş işi göstərir: «Quando sono arrivato, il film era già cominciato» — mən çatanda film artıq başlamışdı. Köməkçi felin seçimi passato prossimo-dakı kimidir.'],
    ['futant', s => new RegExp("\\b(avro_|avrai|avra_|avremo|avrete|avranno|saro_|sarai|sara_|saremo|sarete|saranno)\\s+(?:gia_\\s+)?(" + PART + "|" + IRR + ")\\b").test(s),
      'Futuro anteriore: gələcəkdəki bir andan əvvəl bitəcək iş — «avrò finito».',
      'Futuro anteriore = avere / essere gələcəkdə + feli sifət: avrò finito (bitirmiş olacağam). İki mənası var: 1) gələcəkdə daha əvvəl bitəcək iş — «Quando arriverai, avrò già cenato»; 2) keçmişə dair ehtimal — «Sarà già partito» (yəqin artıq gedib).'],
    ['passive', s => /\b(viene|vengono|veniva|verra_|e_ stato|e_ stata|sono stati|sono state|fu)\s+[a-z_]+(?:ato|ata|ati|ate|uto|uta|ito|ita|tto|tta|sto|sta|so|sa)\b/.test(s),
      'Passiv: essere / venire + feli sifət — iş görənin kim olduğu «da» ilə verilir.',
      'Passiv növ: essere + feli sifət (La Gioconda è stata dipinta da Leonardo). İndiki və gələcək zamanda «venire» də işlənir və prosesi vurğulayır: Il pane viene fatto ogni mattina. Feli sifət mübtəda ilə uyğunlaşır. İcraçı «da» ilə verilir: da Dante, dalla polizia.'],
    ['passess', s => new RegExp("\\b(sono|sei|e_|siamo|siete)\\s+(?:gia_\\s+|appena\\s+|mai\\s+)?(andat[oaie]|venut[oaie]|arrivat[oaie]|partit[oaie]|uscit[oaie]|tornat[oaie]|entrat[oaie]|rimast[oaie]|nat[oaie]|stat[oaie]|diventat[oaie]|cadut[oaie]|mort[oaie]|salit[oaie]|scesi|scesa|sceso|successo|finit[oaie])\\b").test(s) || /\b(mi|ti|si|ci|vi)\s+(sono|sei|e_|siamo|siete)\s+[a-z_]+(?:ato|ata|ati|ate|uto|uta|ito|ita|iti)\b/.test(s),
      'Passato prossimo «essere» ilə: hərəkət, vəziyyət dəyişikliyi və refleksiv fellər — feli sifət cinsə uyğunlaşır.',
      'Passato prossimo-da hərəkət və vəziyyət dəyişikliyi bildirən fellər (andare, venire, partire, arrivare, uscire, tornare, restare, nascere, diventare), «essere»in özü və bütün refleksiv fellər «essere» ilə işlənir. Feli sifət mübtəda ilə uyğunlaşır: Marco è andato, Anna è andata, siamo andati, sono andate. Refleksiv: mi sono svegliato / svegliata.'],
    ['passav', s => new RegExp("\\b(ho|hai|ha|abbiamo|avete|hanno)\\s+(?:gia_\\s+|appena\\s+|mai\\s+|sempre\\s+|ancora\\s+)?(" + PART + "|" + IRR + ")\\b").test(s),
      'Passato prossimo: avere + feli sifət — bitmiş keçmiş iş («ho mangiato» — yedim).',
      'Passato prossimo = avere / essere indiki zamanda + feli sifət. Feli sifət: -are → -ato (parlato), -ere → -uto (venduto), -ire → -ito (dormito). Çox işlənən qaydasızlar: fatto, detto, visto, preso, letto, scritto, messo, aperto. Əksər fellər «avere» ilə gəlir və avere ilə feli sifət dəyişmir: Anna ha mangiato. «già» (artıq), «appena» (təzəcə), «mai» (heç) köməkçi fel ilə feli sifət arasında durur.'],
    ['imperf', s => { if (/\b(ero|eri|era|eravamo|eravate|erano|c'era|c'erano|avevo|avevi|aveva|avevamo|avevano|facevo|faceva|facevamo|facevano|dicevo|diceva)\b/.test(s)) return true; const X = /^(bravo|brava|lava|cava|nuovo|nuova|prova|trovo|trova|devo|deve|vivo|viva|arrivo|arriva|ottavo|scrivo|scrive|bevo|beve|riceve|ricevo|chiave|lavo|piove|cattivo|cattiva|attivo|attiva|motivo|positivo|negativo|gratuito|primitivo|definitivo|ulivo|olivo|schiavo|sportivo|sportiva|aggressivo|effettivo|lascivo|archivio|collettivo|festiva|festivo|estivo|estiva|nativo|nativa|relativo|relativa|alternativa|iniziativa|offensiva|cava|nava|recidiva|saliva|deriva|riva|piva|diva|evviva|esclusivo|esclusiva|massiccia|grava|aggrava)$/; return (s.match(/[a-z_]{3,}(?:avo|avi|ava|avamo|avate|avano|evo|evi|eva|evamo|evano|ivo|iva|ivamo|ivano)\b/g) || []).some(w => !X.test(w)); },
      'İmperfetto: keçmişdə vərdiş, təsvir və davam edən fon — «da piccolo giocavo».',
      'İmperfetto keçmişdəki vərdişi (di solito andavo), təsviri (era una bella giornata, faceva caldo) və davam edən fonu (mentre dormivo…) bildirir. Forma: -are → -avo, -ere → -evo, -ire → -ivo; şəxslər -vo, -vi, -va, -vamo, -vate, -vano. essere qaydasızdır: ero, eri, era, eravamo, eravate, erano. Bitmiş konkret hadisə üçün isə passato prossimo işlənir: «Mentre leggevo, è suonato il telefono».'],
    ['fut', s => /\b(vivro_|vivrai|vivra_|vivremo|vivranno|saro_|sarai|sara_|saremo|sarete|saranno|avro_|avrai|avra_|avremo|andro_|andrai|andra_|andremo|faro_|farai|fara_|verro_|verrai|verra_|vedro_|potro_|dovro_|vorro_|staro_|[a-z_]{2,}(?:ero_|erai|era_|eremo|erete|eranno|iro_|irai|ira_|iremo|iranno))\b/.test(s),
      'Gələcək zaman (futuro semplice): -erò, -irò sonluqları — «partirò» (yola düşəcəyəm).',
      'Futuro semplice: -are və -ere → -erò (parlerò, leggerò), -ire → -irò (dormirò); şəxslər -ò, -ai, -à, -emo, -ete, -anno, vurğu sondadır. Qaydasız: sarò, avrò, andrò, farò, verrò, vedrò, potrò, dovrò, vorrò. Yaxın planlar üçün indiki zaman da işlənir: «Domani vado a Roma». Futuro ehtimal da bildirir: «Sarà a casa» — yəqin evdədir.'],
    ['cond', s => /\b(vorrei|vorresti|vorrebbe|vorremmo|potrei|potresti|potrebbe|potremmo|dovrei|dovresti|dovrebbe|dovremmo|sarebbe|sarei|avrei|andrei|farei|faresti|direi|piacerebbe|[a-z_]{2,}(?:erei|eresti|erebbe|eremmo|ereste|erebbero|irei|iresti|irebbe))\b/.test(s),
      'Condizionale: nəzakətli xahiş, arzu və məsləhət — «vorrei» (istərdim), «potrebbe…?».',
      'Condizionale presente nəzakət (Potrebbe aiutarmi?), arzu (Mi piacerebbe vivere a Roma) və məsləhət (Dovresti riposare) üçün işlənir. Forma: -are / -ere → -erei, -ire → -irei; şəxslər -ei, -esti, -ebbe, -emmo, -este, -ebbero. Qaydasız: vorrei, potrei, dovrei, sarei, avrei, andrei, farei. «Voglio» birbaşa, «vorrei» isə nəzakətli səslənir.'],
    ['prog', s => /\b(sto|stai|sta|stiamo|state|stanno|stavo|stavi|stava|stavamo|stavano)\s+(per\s+[a-z_]+(?:are|ere|ire)|[a-z_]+(?:ando|endo))\b/.test(s),
      'stare + gerundio — hazırda davam edən iş; stare per — … etmək üzrə.',
      '«stare + gerundio» indi davam edən işi bildirir: sto lavorando (hazırda işləyirəm). Gerundio: -are → -ando, -ere / -ire → -endo; qaydasız: facendo, dicendo, bevendo. «stare per + məsdər» — az qalıb, … üzrə: «Il treno sta per partire». Keçmişdə: stavo uscendo, stavo per chiamarti.'],
    ['refl', s => /\b(mi|ti|si|ci|vi)\s+(sveglio|svegli|sveglia|svegliamo|alzo|alzi|alza|alziamo|lavo|lavi|lava|vesto|vesti|veste|sento|senti|sente|sentiamo|vediamo|vedete|vedono|preparo|prepara|riposo|riposa|diverto|diverte|divertiamo|annoio|annoia|arrabbi|arrabbia|preoccupi|preoccupa|trovo|trova|siedi|sieda|metto|metti|mette|tolgo|addormento|addormenta|trucca|rade|pettina|scusi|scusa|innamora|innamorano|conoscono|scriviamo|sentiamo|sbrighi)\b/.test(s) || /\b(mi chiamo|ti chiami|si chiama|si chiamano)\b/.test(s) || /\b[a-z_]+(?:arsi|ersi|irsi|armi|arti|ati|iamoci)\b/.test(s),
      'Refleksiv fel: hərəkət özünə yönəlir — mi, ti, si, ci, vi felin əvvəlinə gəlir («mi sveglio»).',
      'Refleksiv fellər (svegliarsi, alzarsi, vestirsi, divertirsi) əvəzliklə işlənir: mi sveglio, ti svegli, si sveglia, ci svegliamo, vi svegliate, si svegliano. Cəmdə «bir-birini» mənası da verir: ci vediamo (görüşürük). Keçmişdə həmişə essere ilə: mi sono alzato / alzata. Məsdər və əmrdə əvəzlik sona birləşir: devo alzarmi, sbrigati!'],
    ['pron', s => (s = s.replace(/\bla porta\b/g, ' ')) && (/\b(lo|la|li|le|gli|ne|me lo|me la|te lo|te la|ce lo|ve lo|glielo|gliela|glieli)\s+(conosco|conosci|conosce|conosciamo|vedo|vedi|vede|compro|compri|compra|prendo|prendi|prende|faccio|fai|mangio|mangi|porto|porta|porti|chiamo|chiami|aspetto|aspetti|trovo|trovi|dico|dici|dice|do|dai|regalo|telefono|scrivo|mando|presto|restituisco|spiego|spieghi|voglio|vuoi|ho|hai|ha|abbiamo|avete|hanno|serve|offro|passo|apro|leggo|sento|senti|capisco|uso|posso|puoi|puo_|devo|so|sai|consiglio|incarto|accompagni|vendo|cerco|sento|ripeto|penso|parliamo|ricordo)\b/.test(s) || /\b(gliel'|me l'|te l'|l'ho|l'hai|l'ha|l'abbiamo|l'avete|l'hanno)/.test(s)),
      'Tamamlıq əvəzliyi: lo / la (onu), gli / le (ona), ne (ondan) — felin əvvəlinə gəlir.',
      'Tamamlıq əvəzlikləri feldən əvvəl durur. Nəyi? kimi? — lo, la, li, le (Lo conosco); kimə? — gli (ona, kişi; onlara), le (ona, qadın), Le (Sizə). «ne» miqdar bildirir: Ne voglio tre. «ci» yer: Ci vado domani. İkisi birləşəndə: me lo, te la, glielo. Keçmişdə lo / la saitdən əvvəl l’ olur və feli sifət uyğunlaşır: «La pizza? L’ho mangiata».'],
    ['siimp', s => /\bsi\s+(dice|puo_|deve|mangia|parla|vive|vede|vende|vendono|usa|usano|beve|entra|sta|cercano|cerca|studiano|raccolgono|raccoglie|tramanda|fa|dicono)\b/.test(s),
      'Ümumi şəxs «si»: «si dice» — deyirlər, «si può» — olar.',
      '«si» + 3-cü şəxs feli ümumi şəxs bildirir: In Italia si mangia bene (İtaliyada yaxşı yeyirlər), Si dice che… (Deyirlər ki…), Non si può fumare (Siqaret çəkmək olmaz). Cəm isimlə fel də cəmdə: Si vendono case. Bu quruluş azərbaycanca «-ılır, -ilir» passivinə yaxındır.'],
    ['rel', s => /\b(in cui|con cui|per cui|di cui|a cui|da cui|su cui|il quale|la quale|i quali|le quali|del quale|della quale|nella quale|alla quale|quello che|cio_ che|tutto quello che)\b/.test(s),
      'Nisbi əvəzlik: sözönü ilə «cui» işlənir — «la città in cui vivo» (yaşadığım şəhər).',
      'Nisbi əvəzliklər iki cümləni bağlayır. «che» — mübtəda və tamamlıq: il libro che leggo. Sözönündən sonra «cui»: in cui, con cui, di cui, per cui (il motivo per cui — … səbəbi). Rəsmi dildə «il quale / la quale / i quali / le quali» cinsi göstərir. «quello che / ciò che» — nə ki: Quello che dici è vero.'],
    ['cmp', s => /\b(piu_|meno)\s+[a-z_]+\s+(di|del|dello|della|dell'|dei|degli|delle|che)\b/.test(s) || /\b(migliore|migliori|peggiore|il piu_|la piu_|i piu_|le piu_|[a-z_]+issim[oaie])\b/.test(s) || /\b(come|quanto)\s+(me|te|lui|lei|suo|sua|mio|mia)\b/.test(s),
      'Müqayisə: più / meno + sifət + di; ən — il / la più; çox — -issimo.',
      'Müqayisə dərəcəsi: più (meno) + sifət + di — Roma è più grande di Firenze; di + artikl birləşir (dell’autobus). Bərabərlik: alto come suo padre. Üstünlük: il più alto della classe, mütləq: bellissimo. Qaydasız: buono → migliore → il migliore, cattivo → peggiore.'],
    ['modal', s => /\b(posso|puoi|puo_|possiamo|potete|possono|voglio|vuoi|vuole|vogliamo|volete|vogliono|devo|devi|deve|dobbiamo|dovete|devono|so|sai|sa|sappiamo|sanno)\s+(?:[a-z_']+\s+)?[a-z_]+(?:are|ere|ire|armi|arti|arsi|erlo|arla|arlo|ermi|irmi)\b/.test(s),
      'Modal fel + məsdər: posso / voglio / devo / so + felin məsdəri — «posso entrare?».',
      'potere (bacarmaq, olmaq), volere (istəmək), dovere (məcbur olmaq), sapere (öyrənilmiş bacarıq) arxasınca birbaşa məsdər gəlir: Posso pagare con la carta? Voglio imparare l’italiano. Devo andare. So nuotare. Bu fellər qaydasızdır: posso / puoi / può, voglio / vuoi / vuole, devo / devi / deve, so / sai / sa.'],
    ['piace', s => /\b(mi|ti|gli|le|ci|vi)\s+(piace|piacciono|piaceva|piacevano|e_ piaciut[oa]|sono piaciut[ie]|piacerebbe)\b/.test(s) || /\ba\s+[a-z_]+\s+piace\b/.test(s),
      '«mi piace» — hərfi «mənə xoş gəlir»: tək isim — piace, cəm — piacciono.',
      'piacere azərbaycanca «xoşlamaq» kimi deyil, «xoşa gəlmək» kimi qurulur: Mi piace la pizza (pizza mənə xoş gəlir). Xoşa gələn şey cəmdirsə — mi piacciono le mele; feldirsə — mi piace cucinare. Kimə: mi, ti, gli, le, ci, vi və ya «a + ad»: A Marco piace il calcio. Keçmişdə essere ilə: mi è piaciuto il film.'],
    ['cè', s => /\b(c'e_|ci sono|c'era|c'erano|non c'e_|ci sara_)\b/.test(s),
      '«c’è» — var (tək), «ci sono» — var (cəm).',
      'Bir şeyin olduğunu bildirmək: tək — c’è (C’è una farmacia qui vicino), cəm — ci sono (Ci sono molti turisti). İnkar: non c’è / non ci sono. Keçmişdə: c’era, c’erano; gələcəkdə: ci sarà, ci saranno. Sual sırası dəyişmir, ton qalxır: C’è un bagno?'],
    ['prep', s => /\b(al|allo|alla|all'|ai|agli|alle|del|dello|della|dell'|dei|degli|delle|nel|nello|nella|nell'|nei|negli|nelle|sul|sullo|sulla|sull'|sui|sulle|dal|dallo|dalla|dall'|dai|dalle)\b/.test(s),
      'Birləşmiş sözönü: a, di, in, su, da + il / la → al, della, nel, sul, dal.',
      'a, di, da, in, su sözönləri müəyyənlik artiklı ilə birləşir: a + il = al (vado al mare), di + la = della (la casa della nonna), in + il = nel (nel parco), su + il = sul (sul tavolo), da + i = dai (vado dai nonni — nənəmgilə). Formaları artikla uyğun dəyişir: allo, alla, all’, ai, agli, alle.'],
    ['neg', s => /\bnon\b/.test(s),
      'İnkar: «non» felin əvvəlinə gəlir; non … mai (heç vaxt), non … più (daha yox).',
      'İnkar üçün feldən əvvəl «non»: Non lavoro oggi. İtalyancada ikiqat inkar normaldır: non … mai (heç vaxt), non … più (daha yox), non … niente (heç nə), non … nessuno (heç kim), non … ancora (hələ yox). Əvəzlik varsa, «non» ondan da əvvəl gəlir: Non lo so.'],
    ['essere', s => /\b(sono|sei|e_|siamo|siete)\b/.test(s),
      '«essere» (olmaq): sono, sei, è, siamo, siete, sono — «Sono studente».',
      '«essere» azərbaycancadakı «-am, -san, -dır» şəkilçilərinin yerini tutur: io sono, tu sei, lui / lei è, noi siamo, voi siete, loro sono. Şəxs əvəzliyi çox vaxt atılır: Sono di Baku. Yaş «essere» ilə yox, «avere» ilə deyilir: Ho vent’anni. «è» (o, …dır) vurğulu yazılır, «e» isə «və» deməkdir.'],
    ['avere', s => /\b(ho|hai|ha|abbiamo|avete|hanno)\b/.test(s),
      '«avere» (malik olmaq): ho, hai, ha — «Ho un fratello»; yaş və hisslər də avere ilə.',
      '«avere»: ho, hai, ha, abbiamo, avete, hanno — «h» oxunmur. Azərbaycanca «-ım var» mənası verir: Ho un cane (itim var). Yaş: Ho vent’anni. Hisslər: ho fame (acam), ho sete (susuzam), ho freddo, ho paura, ho ragione. Passato prossimo-da da köməkçi feldir: ho mangiato.'],
    ['art', s => /\b(il|lo|la|i|gli|le|l')\b|\bl'[a-z_]/.test(s) || /\b(un|uno|una|un')\b|\bun'[a-z_]/.test(s),
      'Artikl: kişi cinsi il (lo), qadın cinsi la; saitdən əvvəl l’; qeyri-müəyyən un / una.',
      'Hər ismin cinsi var və artikl onu göstərir. Müəyyən: il libro, la casa; saitdən əvvəl l’amico, l’acqua; s + samit, z, gn, ps ilə başlayan kişi cinsi — lo studente, lo zio. Cəmdə: il → i, lo / l’ (kişi) → gli, la → le. Qeyri-müəyyən: un libro, uno studente, una casa, un’amica. Tək ailə üzvü yiyəlik əvəzliyi ilə artiklsız gəlir: mia madre, amma la mia famiglia.'],
  ];
  function notes(sent, n, full) {
    const s = ' ' + String(sent || '').toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:«»"()]/g, ' ').replace(/\s+/g, ' ').replace(/[àáèéìòóù]/g, c => ({ 'à': 'a_', 'á': 'a_', 'è': 'e_', 'é': 'e_', 'ì': 'i_', 'ò': 'o_', 'ó': 'o_', 'ù': 'u_' })[c]) + ' ';
    const out = [];
    for (const r of R) { if (out.length >= n) break; let hit = false; try { hit = r[1](s) } catch (e) {} if (hit) out.push({ k: r[0], t: full ? r[3] : r[2] }); }
    return out;
  }
  function ruleOf(x) { if (!x || !x.items) return null; const l = x.items.find((it, i) => i > 0 && it.t === 'learn' && it.body && it.title && !/^Yeni sözlər/.test(it.title)); return l ? { t: l.title, b: l.body } : null; }
  function sentOf(it, right) { if (!it) return ''; if (it.t === 'mc') { const r = String(right || ''); return /[əğışçöü]/i.test(r) ? '' : r; } return it.en || String(right || ''); }
  function fb(it, ok, right, box) {
    if (!box || !it || it.t === 'learn') return;
    const full = P(); if (!full && ok) return;
    const L = A().LS, x = L && L.a && L.a.x, rule = ruleOf(x);
    const ns = notes(sentOf(it, right), full ? 3 : 1, full);
    let h = '';
    if (full && ok && it.e) h += `<p>${fmt(it.e)}</p>`;
    h += ns.map(n => `<p><span class="gm">•</span> ${fmt(n.t)}</p>`).join('');
    if (full && rule && (!ns.length || !ok)) h += `<p><span class="gm">•</span> Bu dərsin qaydası — <b>${E(rule.t)}</b>: ${fmt(rule.b)}</p>`;
    else if (!full && rule && !ns.length) h += `<p><span class="gm">•</span> <b>${E(rule.t)}</b>: ${fmt(String(rule.b).split(/(?<=[.!?])\s/)[0])}</p>`;
    if (!h) return;
    if (!full) h += `<p style="margin-top:6px;font-size:13px;color:#7a5a12">👑 Premium-da hər cavabdan sonra geniş izah, nümunələr və dərsin qaydası görünür.</p>`;
    const el = document.createElement('div'); el.className = 'grfb';
    el.innerHTML = `<small>📘 Qrammatika${full ? '' : ' · qısa'}</small>` + h;
    const btn = box.querySelector('#lNext'); box.insertBefore(el, btn || null);
  }
  window.ITGRAM = { notes, fb, ruleOf };
})();
