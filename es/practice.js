// Addım — İspan dili məşqləri (A1): Listening, Reading, Speaking, Writing
// Dinləmə sətri: 'f|Ad|mətn' (qadın) / 'm|Ad|mətn' (kişi). Sual: [sual, [DÜZGÜN, səhvlər…], izah]
(function () {
  const L = [], R = [];
  const ls = (id, lvl, title, lines, qs) => L.push({ id: 'es-ls-' + id, lvl, title, qs, lines: lines.map(s => { const [v, n, ...t] = s.split('|'); return [n, t.join('|'), v === 'f' ? 'airy' : 'rounded']; }) });
  const rd = (id, lvl, title, text, gl, qs) => R.push({ id: 'es-rd-' + id, lvl, title, text, gl, qs });

  ls('a1-1', 'a1', 'Kafedə', ['m|Camarero|¡Buenos días! ¿Qué le pongo?', 'f|Aysel|Buenos días. Un café con leche y una tostada, por favor.', 'm|Camarero|¿La tostada con mantequilla o con tomate?', 'f|Aysel|Con tomate, gracias. ¿Cuánto es?', 'm|Camarero|Son tres euros y medio.', 'f|Aysel|Aquí tiene. ¡Adiós!'],
    [['Aysel nə sifariş edir?', ['Un café con leche y una tostada', 'Un té y un bocadillo', 'Dos cafés con leche y un zumo', 'Una tostada con mantequilla'], '«Un café con leche y una tostada, por favor.»'],
     ['Hesab nə qədərdir?', ['3,50 €', '3,15 €', '13,50 €', '2,50 €'], '«Son tres euros y medio» — üç avro yarım.'],
     ['«¿Qué le pongo?» nə deməkdir?', ['Sizə nə verim?', 'Haradan gəlirsiniz?', 'Neçəyədir?', 'Necəsiniz?'], 'İspan kafelərində ofisiantın adi sualı: sizə nə verim?']]);
  ls('a1-2', 'a1', 'Yeni qonşu', ['f|Lucía|¡Hola! ¿Eres el nuevo vecino?', 'm|Elvin|Sí, hola. Me llamo Elvin.', 'f|Lucía|Encantada, yo soy Lucía. ¿De dónde eres?', 'm|Elvin|Soy de Bakú, en Azerbaiyán. ¿Y tú?', 'f|Lucía|Yo soy de Sevilla, pero vivo aquí, en Madrid, desde hace dos años.', 'm|Elvin|¡Qué bien! Yo estudio arquitectura en la universidad.', 'f|Lucía|Yo trabajo en una farmacia.'],
    [['Lucía haralıdır?', ['De Sevilla', 'De Madrid', 'De Bakú', 'De Barcelona'], '«Yo soy de Sevilla, pero vivo aquí, en Madrid.»'],
     ['Elvin nə oxuyur?', ['Arquitectura', 'Farmacia', 'Medicina', 'Economía'], '«Yo estudio arquitectura en la universidad.»'],
     ['Lucía harada işləyir?', ['En una farmacia', 'En la universidad', 'En un banco', 'En un bar'], '«Yo trabajo en una farmacia» — aptekdə işləyirəm.']]);
  ls('a1-3', 'a1', 'Bazarda', ['f|Señora|Buenos días, quería un kilo de tomates.', 'm|Vendedor|Aquí tiene. ¿Algo más?', 'f|Señora|Sí, medio kilo de fresas y tres limones.', 'm|Vendedor|Lo siento, no quedan fresas. Hay cerezas.', 'f|Señora|Vale, entonces medio kilo de cerezas.', 'm|Vendedor|Son siete euros en total.'],
    [['Xanım neçə kilo pomidor alır?', ['Un kilo', 'Medio kilo', 'Dos kilos', 'Tres kilos'], '«Quería un kilo de tomates.»'],
     ['Nə qurtarıb?', ['Las fresas', 'Los limones', 'Las cerezas', 'Los tomates'], '«No quedan fresas» — çiyələk qalmayıb.'],
     ['Hamısı neçəyədir?', ['7 €', '6 €', '17 €', '3 €'], '«Son siete euros en total.»']]);
  ls('a1-4', 'a1', 'Saat neçədə görüşək?', ['m|Marcos|¿Sí? Hola, Sara. ¿Estás libre el sábado?', 'f|Sara|El sábado no, tengo una fiesta. El domingo sí.', 'm|Marcos|Perfecto. ¿Vamos al cine el domingo?', 'f|Sara|¡Vale! ¿A qué hora empieza la película?', 'm|Marcos|A las ocho y media. ¿Quedamos a las ocho delante del cine?', 'f|Sara|Muy bien. ¡Hasta el domingo!'],
    [['Onlar kinoya nə vaxt gedir?', ['El domingo', 'El sábado', 'El viernes', 'Hoy'], 'Şənbə Saranın qonaqlığı var: «El domingo sí.»'],
     ['Film saat neçədə başlayır?', ['A las ocho y media', 'A las ocho', 'A las siete y media', 'A las nueve'], '«A las ocho y media» — səkkiz otuz.'],
     ['Harada görüşürlər?', ['Delante del cine', 'En casa de Sara', 'En la fiesta', 'En el bar'], '«delante del cine» — kinonun qabağında.']]);
  ls('a1-5', 'a1', 'Yol soruşmaq', ['f|Turista|Perdone, ¿dónde está la estación?', 'm|Señor|Siga todo recto y después gire a la derecha.', 'f|Turista|¿Está lejos?', 'm|Señor|No, a diez minutos a pie. Está cerca del museo.', 'f|Turista|¿Hay también un autobús?', 'm|Señor|Sí, el número siete. La parada está aquí, a la izquierda.', 'f|Turista|¡Muchas gracias!'],
    [['Turist hara getmək istəyir?', ['A la estación', 'Al museo', 'Al hotel', 'Al centro'], '«¿Dónde está la estación?»'],
     ['Piyada nə qədər çəkir?', ['Diez minutos', 'Siete minutos', 'Dos minutos', 'Veinte minutos'], '«A diez minutos a pie.» 7 isə avtobusun nömrəsidir.'],
     ['Dayanacaq haradadır?', ['A la izquierda', 'A la derecha', 'Cerca del museo', 'Delante de la estación'], '«La parada está aquí, a la izquierda.»']]);
  ls('a1-6', 'a1', 'Mənim ailəm', ['f|Marta|¿Quiénes son en esta foto?', 'm|Tural|Es mi familia. Este es mi padre, es médico.', 'f|Marta|¿Y la chica del pelo largo?', 'm|Tural|Es mi hermana Nigar. Tiene diecisiete años.', 'f|Marta|¡Qué simpática! ¿Y este señor?', 'm|Tural|Es mi abuelo. Tiene ochenta años y juega al ajedrez todos los días.'],
    [['Turalın atası nə işləyir?', ['Es médico', 'Es cocinero', 'Es profesor', 'Es ingeniero'], '«Este es mi padre, es médico.»'],
     ['Nigarın neçə yaşı var?', ['17', '16', '18', '70'], '«Tiene diecisiete años» — on yeddi.'],
     ['Baba nə oynayır?', ['Al ajedrez', 'Al fútbol', 'A las cartas', 'Al tenis'], '«juega al ajedrez todos los días» — hər gün şahmat oynayır.']]);
  ls('a1-7', 'a1', 'Paltar mağazasında', ['f|Dependienta|Buenas tardes, ¿le puedo ayudar?', 'm|Cliente|Sí, busco una chaqueta negra.', 'f|Dependienta|¿Qué talla tiene?', 'm|Cliente|La mediana.', 'f|Dependienta|Esta cuesta ochenta euros, pero hoy hay descuento: sesenta.', 'm|Cliente|Me gusta. ¿Dónde está el probador?', 'f|Dependienta|Al fondo, a la derecha.'],
    [['Müştəri nə axtarır?', ['Una chaqueta negra', 'Una camisa negra', 'Una chaqueta blanca', 'Unos zapatos'], '«Busco una chaqueta negra.»'],
     ['Endirimlə qiymət nə qədərdir?', ['60 €', '80 €', '70 €', '16 €'], 'Əvvəl 80, bu gün endirimlə «sesenta» — 60.'],
     ['«el probador» nədir?', ['geyinib-baxma kabinası', 'kassa', 'anbar', 'çıxış'], 'probarse — geyinib baxmaq, el probador — bunun üçün kabina.']]);
  ls('a1-8', 'a1', 'Dünən nə etdin?', ['m|Lucas|¡Hola, Ana! ¿Qué hiciste ayer?', 'f|Ana|Fui a la playa con mi hermana.', 'm|Lucas|¡Qué bien! ¿Comisteis pescado?', 'f|Ana|No, comimos una pizza. ¿Y tú?', 'm|Lucas|Yo trabajé todo el día.', 'f|Ana|¡Pobre! ¿Vienes con nosotras el domingo?', 'm|Lucas|¡Sí, con mucho gusto!'],
    [['Ana dünən hara getmişdi?', ['A la playa', 'Al trabajo', 'A la montaña', 'Al cine'], '«Fui a la playa con mi hermana.»'],
     ['Nə yeyiblər?', ['Una pizza', 'Pescado', 'Una paella', 'Un helado'], '«No, comimos una pizza.»'],
     ['Lucas dünən nə edib?', ['Trabajó', 'Durmió', 'Estudió', 'Fue al cine'], '«Yo trabajé todo el día» — bütün günü işləyib.']]);

  rd('a1-1', 'a1', 'Mi día', 'Me llamo Samir. Tengo veinte años y vivo en Bakú. Todos los días me levanto a las siete y bebo un té. Después tomo el metro y voy a la universidad. Estudio economía. Las clases terminan a las dos. Por la tarde estudio en la biblioteca o trabajo en un bar. Por la noche ceno con mi familia y veo una película. Me acuesto a medianoche.',
    { 'levanto': 'yuxudan dururam (me levanto)', 'bebo': 'içirəm', 'tomo': 'minirəm, götürürəm', 'clases': 'dərslər', 'terminan': 'bitirlər', 'biblioteca': 'kitabxana', 'ceno': 'şam edirəm', 'acuesto': 'yatağa girirəm (me acuesto)' },
    [['Samir nə oxuyur?', ['Economía', 'Medicina', 'Español', 'Historia'], '«Estudio economía.»'],
     ['Universitetə necə gedir?', ['En metro', 'A pie', 'En autobús', 'En coche'], '«tomo el metro y voy a la universidad».'],
     ['Dərslər saat neçədə bitir?', ['A las dos', 'A las doce', 'A las siete', 'A medianoche'], '«Las clases terminan a las dos.»']]);
  rd('a1-2', 'a1', 'Un correo a Lucía', 'Querida Lucía: ¿Cómo estás? Yo estoy muy bien. Estoy en Granada con mis padres. ¡La ciudad es preciosa! Las calles son estrechas y hay muchas flores. El hotel es pequeño pero muy bonito. Hoy hace calor y hace sol. Esta mañana visitamos la Alhambra, un palacio muy antiguo. Ahora estamos en una terraza y como un helado de limón. Volvemos a casa el domingo. Un beso, Marta',
    { 'querida': 'əziz', 'padres': 'valideynlər', 'estrechas': 'dar', 'pequeño': 'kiçik', 'visitamos': 'ziyarət etdik', 'palacio': 'saray', 'terraza': 'açıq kafe, terras', 'volvemos': 'qayıdırıq', 'beso': 'öpüş' },
    [['Marta kiminlə səyahət edir?', ['Con sus padres', 'Con Lucía', 'Sola', 'Con la escuela'], '«Estoy en Granada con mis padres.»'],
     ['Alhambra nədir?', ['Un palacio antiguo', 'Un hotel', 'Una terraza', 'Una calle'], '«la Alhambra, un palacio muy antiguo».'],
     ['Marta indi nə edir?', ['Come un helado', 'Visita la Alhambra', 'Vuelve a casa', 'Duerme en el hotel'], '«Ahora estamos en una terraza y como un helado de limón.»']]);
  rd('a1-3', 'a1', 'Se alquila habitación', 'Se alquila habitación en el centro, cerca de la universidad. La habitación tiene mucha luz y hay una cama, una mesa y un armario. La cocina y el baño son compartidos con dos estudiantes. Hay wifi. Cuesta trescientos cincuenta euros al mes. No se puede fumar. La habitación está libre desde el uno de septiembre. Llamar a Paula después de las seis de la tarde.',
    { 'alquila': 'kirayə verilir (se alquila)', 'luz': 'işıq', 'armario': 'şkaf', 'compartidos': 'ortaq, şərikli', 'fumar': 'siqaret çəkmək', 'libre': 'boş', 'desde': '-dan etibarən', 'llamar': 'zəng etmək' },
    [['Otaq neçəyədir?', ['350 € al mes', '250 € al mes', '350 € a la semana', '530 € al mes'], '«trescientos cincuenta euros al mes».'],
     ['Nə ortaqdır?', ['La cocina y el baño', 'La habitación', 'La cama', 'El armario'], '«La cocina y el baño son compartidos con dos estudiantes.»'],
     ['Paulaya nə vaxt zəng etmək lazımdır?', ['Después de las seis', 'Por la mañana', 'El uno de septiembre', 'Antes de las seis'], '«después de las seis de la tarde».']]);
  rd('a1-4', 'a1', 'Casa Rosa', 'El restaurante «Casa Rosa» está en una plaza pequeña. Abre todos los días, pero los lunes está cerrado al mediodía. La carta no es larga: cuatro primeros, cuatro segundos y tres postres. El pan es casero. El plato más famoso es la paella. Una cena cuesta unos veinticinco euros. Los sábados siempre está lleno, por eso es mejor reservar.',
    { 'abre': 'açılır, işləyir', 'cerrado': 'bağlı', 'carta': 'menyu', 'postres': 'desertlər', 'casero': 'ev üsulu, evdə bişən', 'famoso': 'məşhur', 'lleno': 'dolu', 'reservar': 'rezerv etmək' },
    [['Restoran nə vaxt bağlıdır?', ['Los lunes al mediodía', 'Los sábados', 'Los lunes todo el día', 'Los domingos'], '«los lunes está cerrado al mediodía» — yalnız günorta.'],
     ['Ən məşhur yemək hansıdır?', ['La paella', 'El postre', 'El pescado', 'El pan'], '«El plato más famoso es la paella.»'],
     ['Şənbə günü nə etmək yaxşıdır?', ['Reservar', 'Comer en casa', 'Llegar tarde', 'Pagar antes'], '«es mejor reservar».']]);
  rd('a1-5', 'a1', 'Mi gato Leo', 'Tengo un gato. Se llama Leo y tiene tres años. Es grande, blanco y negro. Leo duerme mucho: le gusta el sofá, pero prefiere mi cama. Come dos veces al día. No le gusta el agua y tiene miedo del perro de los vecinos. Por la mañana me despierta a las seis porque tiene hambre. Es un poco perezoso, pero es mi mejor amigo.',
    { 'duerme': 'yatır', 'prefiere': 'üstün tutur', 'veces': 'dəfə', 'miedo': 'qorxu (tiene miedo — qorxur)', 'vecinos': 'qonşular', 'despierta': 'oyadır', 'hambre': 'aclıq (tiene hambre — acdır)', 'perezoso': 'tənbəl' },
    [['Leo harada yatmağı üstün tutur?', ['En la cama', 'En el sofá', 'En la cocina', 'Con los vecinos'], '«prefiere mi cama».'],
     ['Nədən qorxur?', ['Del perro de los vecinos', 'De la cama', 'De los niños', 'Del coche'], '«tiene miedo del perro de los vecinos».'],
     ['Niyə saat altıda oyadır?', ['Tiene hambre', 'Quiere salir', 'Tiene miedo', 'Quiere jugar'], '«porque tiene hambre» — ac olduğu üçün.']]);
  rd('a1-6', 'a1', 'El fin de semana de Lucas', 'El sábado Lucas fue al mercado con su madre. Compraron fruta y pescado. Al mediodía comieron en casa de los abuelos. Por la tarde Lucas jugó al fútbol con sus amigos, pero su equipo perdió. El domingo se quedó en casa porque llovió todo el día. Leyó un libro y durmió mucho. Por la noche llamó a su novia.',
    { 'compraron': 'aldılar', 'abuelos': 'nənə və baba', 'jugó': 'oynadı', 'equipo': 'komanda', 'perdió': 'uduzdu', 'quedó': 'qaldı (se quedó)', 'llovió': 'yağış yağdı', 'leyó': 'oxudu', 'novia': 'sevgilisi (qız)' },
    [['Şənbə harada nahar ediblər?', ['En casa de los abuelos', 'En un restaurante', 'En el mercado', 'En casa de unos amigos'], '«comieron en casa de los abuelos».'],
     ['Futbolda nə olub?', ['Su equipo perdió', 'Su equipo ganó', 'No jugaron', 'Lucas llegó tarde'], '«su equipo perdió» — uduzub.'],
     ['Lucas bazar günü niyə evdə qalıb?', ['Porque llovió', 'Porque trabajó', 'Porque estudió', 'Porque esperó a su madre'], '«porque llovió todo el día».']]);

  window.PRAC = { listening: L, reading: R };

  window.SPEAKP = {
    a1: [
      ['Buenos días, ¿cómo está?', 'Sabahınız xeyir, necəsiniz?', '«d» iki sait arasında çox yumşaqdır. Sualda ton sonda dəyişir.'],
      ['Me llamo Aysel, encantada.', 'Mənim adım Ayseldir, tanış olmağıma şadam.', '«ll» — «y»: «me YA-mo».'],
      ['Quería un café con leche, por favor.', 'Südlü qəhvə istərdim, zəhmət olmasa.', '«qu» — «k»: «ke-Rİ-a»; «che» — «çe»: «LE-çe».'],
      ['¿Cuánto cuesta esta camisa?', 'Bu köynək neçəyədir?', '«cu» + sait — «ku»: «KUAN-to KUES-ta».'],
      ['¿Dónde está la estación?', 'Vağzal haradadır?', '«ción» — vurğu sondadır: «es-ta-SYON» (İspaniyada «s» yerinə dil dişlərin arasında deyilir).'],
      ['Tengo dos hermanos y una hermana.', 'İki qardaşım və bir bacım var.', '«h» oxunmur: «er-MA-nos».'],
      ['Mi familia es muy grande.', 'Mənim ailəm çox böyükdür.', '«familia» — vurğu «mi» hecasında: «fa-Mİ-lya».'],
      ['Me gusta mucho la comida española.', 'İspan yeməyini çox xoşlayıram.', '«ñ» — yumşaq «ny»: «es-pa-NYO-la». «gu» — «qu»: «QUS-ta».'],
      ['Hoy hace mucho calor.', 'Bu gün çox istidir.', '«hoy» — «oy», «hace» — «A-se»: «h» heç vaxt oxunmur.'],
      ['El jueves trabajo en casa.', 'Cümə axşamı evdə işləyirəm.', '«j» — «x»: «XUE-ves», «tra-BA-xo».']]
  };

  window.WRITEP = {
    a1: [
      { t: 'Özünü təqdim et: adın, yaşın, haralı olduğun və nə ilə məşğul olduğun (3–5 cümlə).', k: ['Me llamo…', 'Tengo … años', 'Soy de…', 'Estudio / Trabajo…', 'Me gusta…'], s: 'Me llamo Aysel y tengo veintiún años. Soy de Bakú, en Azerbaiyán. Estudio idiomas en la universidad. Me gusta leer y escuchar música.', c: ['Yaşı «tener» ilə yazdım: tengo … años', '«años» sözündə ñ var', 'Fellər «yo» formasındadır'] },
      { t: 'Ailəni təsvir et: neçə nəfərdir, kim nə işləyir (4–5 cümlə).', k: ['En mi familia somos…', 'Mi padre / Mi madre…', 'es médico / profesora', 'se llama…', 'Tiene … años'], s: 'En mi familia somos cuatro. Mi padre se llama Rauf y es médico. Mi madre es profesora. Mi hermano tiene quince años y va a la escuela. Los domingos siempre comemos juntos.', c: ['Peşəni artiklsız yazdım: es médico', 'Sifətlərin cinsi uyğundur', 'Hər cümlədə fel var'] },
      { t: 'Adi gününü yaz: səhərdən axşama nə edirsən? (4–6 cümlə)', k: ['Por la mañana…', 'A las siete…', 'Después…', 'Por la tarde…', 'Por la noche…'], s: 'Por la mañana me levanto a las siete y desayuno. Después voy al trabajo en metro. A la una como con mis compañeros. Por la tarde trabajo hasta las seis. Por la noche ceno y veo una película.', c: ['Saatlarda «a las» yazdım (birdə «a la una»)', 'a + el → al yazdım', '«después» kimi bağlayıcı işlətdim'] },
      { t: 'Dostuna qısa mesaj yaz: şənbə kinoya dəvət et, vaxtı və yeri de.', k: ['¡Hola!', '¿Estás libre el sábado?', '¿Vamos al cine?', 'La película empieza a las…', 'Quedamos delante de…'], s: '¡Hola, Marcos! ¿Estás libre el sábado? ¿Vamos al cine? La película empieza a las ocho. Quedamos a las siete y media delante del cine. ¡Un abrazo! Leyla', c: ['Sual və nida işarəsini əvvələ də qoydum: ¿ ¡', 'Günü, vaxtı və yeri yazdım', 'Salam və sonluq var'] }]
  };
})();
