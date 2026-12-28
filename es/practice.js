// Addım — İspan dili məşqləri (A1–A2): Listening, Reading, Speaking, Writing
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

  // ===================== A2 =====================
  ls('a2-1', 'a2', 'Oteldə qeydiyyat', ['f|Recepcionista|Buenas tardes, bienvenidos. ¿Tienen reserva?', 'm|Rashad|Sí, a nombre de Rashad Aliyev. Una habitación doble para tres noches.', 'f|Recepcionista|A ver… sí. Es la doscientos dos, en la segunda planta.', 'm|Rashad|¿Hay ascensor? Llevamos maletas muy pesadas.', 'f|Recepcionista|Hoy no funciona, lo siento, pero les ayudamos con el equipaje.', 'm|Rashad|Gracias. ¿A qué hora es el desayuno?', 'f|Recepcionista|De siete a diez, en la planta baja. La contraseña del wifi está en la llave.'],
    [['¿Cuántas noches se quedan?', ['Tres', 'Dos', 'Una semana', 'Diez'], '«Una habitación doble para tres noches.»'],
     ['¿Cuál es el problema?', ['El ascensor no funciona', 'La habitación está sucia', 'No hay wifi en el hotel', 'No encuentran la reserva'], '«Hoy no funciona» — lift işləmir.'],
     ['¿Dónde está la contraseña del wifi?', ['En la llave', 'En la habitación', 'En la recepción', 'En la planta baja'], '«La contraseña del wifi está en la llave.»']]);
  ls('a2-2', 'a2', 'Həkimdə', ['m|Médico|Buenos días, dígame, ¿qué le pasa?', 'f|Paciente|Me duele la garganta desde hace tres días y anoche tuve fiebre.', 'm|Médico|¿Cuánto?', 'f|Paciente|Treinta y ocho y medio.', 'm|Médico|Abra la boca… Sí, está muy roja. ¿Es alérgica a algún medicamento?', 'f|Paciente|Sí, a la penicilina.', 'm|Médico|Entonces le doy otra cosa. Una pastilla después de cenar durante cinco días.', 'f|Paciente|¿Puedo ir a trabajar?', 'm|Médico|Mejor no. Quédese en casa hasta el lunes.'],
    [['¿Desde cuándo le duele la garganta?', ['Desde hace tres días', 'Desde ayer', 'Desde hace cinco días', 'Desde el lunes'], '«desde hace tres días» — üç gündür.'],
     ['¿A qué es alérgica?', ['A la penicilina', 'A la leche', 'A nada', 'A las pastillas'], '«Sí, a la penicilina.»'],
     ['¿Qué le recomienda el médico?', ['Quedarse en casa', 'Ir al hospital', 'Trabajar menos horas', 'Comer más fruta'], '«Quédese en casa hasta el lunes» — usted əmri.']]);
  ls('a2-3', 'a2', 'Babanın uşaqlığı', ['f|Clara|Abuelo, ¿cómo era tu vida de niño?', 'm|Abuelo|Vivía en el campo. No teníamos televisión.', 'f|Clara|¿Y qué hacíais por la noche?', 'm|Abuelo|Mi madre contaba historias y nosotros escuchábamos al lado del fuego.', 'f|Clara|¿Ibas a la escuela en autobús?', 'm|Abuelo|No, a pie, incluso cuando nevaba. ¡Eran cuatro kilómetros!', 'f|Clara|¿Te gustaba la escuela?', 'm|Abuelo|Me gustaban las matemáticas, pero le tenía miedo al maestro.'],
    [['¿Dónde vivía el abuelo?', ['En el campo', 'En la ciudad', 'En la costa', 'En otro país'], '«Vivía en el campo.»'],
     ['¿Cómo iba a la escuela?', ['A pie', 'En autobús', 'En bicicleta', 'Con su madre'], '«No, a pie, incluso cuando nevaba.»'],
     ['¿De quién tenía miedo?', ['Del maestro', 'De su madre', 'De la nieve', 'De los animales'], 'Vərdiş və təsvir — imperfecto: vivía, iba, tenía.']]);
  ls('a2-4', 'a2', 'Yay planları', ['m|David|¿Adónde irás de vacaciones este verano?', 'f|Leyla|Iré a Mallorca con dos amigas. Saldremos el cinco de julio.', 'm|David|¡Qué suerte! ¿Iréis en avión?', 'f|Leyla|No, en barco. Es más lento, pero cuesta menos.', 'm|David|¿Y dónde dormiréis?', 'f|Leyla|En un apartamento pequeño cerca de la playa.', 'm|David|Yo me quedaré en la ciudad. Tengo que trabajar hasta agosto.', 'f|Leyla|Si tienes unos días libres, ven a vernos.'],
    [['¿Por qué viaja Leyla en barco?', ['Cuesta menos', 'Es más rápido', 'No le gusta volar', 'No hay vuelos'], '«Es más lento, pero cuesta menos.»'],
     ['¿Dónde dormirá?', ['En un apartamento', 'En un hotel', 'En el barco', 'En casa de una amiga'], '«En un apartamento pequeño cerca de la playa.»'],
     ['¿Qué hará David?', ['Trabajará', 'Irá a Mallorca', 'Estudiará', 'Viajará en julio'], '«Tengo que trabajar hasta agosto.»']]);
  ls('a2-5', 'a2', 'Kirayə mənzil', ['m|Agente|Inmobiliaria Tu Casa, ¿dígame?', 'f|Nigar|Hola, llamo por el piso de la calle Goya. ¿Está libre todavía?', 'm|Agente|Sí. Tiene dos dormitorios, cocina y balcón.', 'f|Nigar|¿Cuánto cuesta al mes?', 'm|Agente|Setecientos euros, gastos incluidos.', 'f|Nigar|¿Está amueblado?', 'm|Agente|La cocina sí, los dormitorios no.', 'f|Nigar|¿Podría verlo mañana por la tarde?', 'm|Agente|Mañana no puedo, pero el jueves a las cuatro, sí.'],
    [['¿Cuántos dormitorios tiene el piso?', ['Dos', 'Uno', 'Tres', 'Cuatro'], '«Tiene dos dormitorios, cocina y balcón.»'],
     ['¿Qué está amueblado?', ['Solo la cocina', 'Todo el piso', 'Solo los dormitorios', 'Nada'], '«La cocina sí, los dormitorios no.» amueblado — mebelli.'],
     ['¿Cuándo lo verá?', ['El jueves a las cuatro', 'Mañana por la tarde', 'El jueves por la mañana', 'Hoy a las siete'], '«el jueves a las cuatro, sí».']]);
  ls('a2-6', 'a2', 'Restoranda səhv', ['f|Clienta|¡Perdone, camarero!', 'm|Camarero|Dígame, señora.', 'f|Clienta|He pedido la ensalada sin atún, pero esta lleva atún.', 'm|Camarero|Lo siento, ha sido un error nuestro. Se la cambio enseguida.', 'f|Clienta|Gracias. No puedo comer pescado, soy alérgica.', 'm|Camarero|Le pido disculpas. Al postre les invita la casa.', 'f|Clienta|Es usted muy amable. Entonces quiero la tarta de queso.'],
    [['¿Qué había pedido la señora?', ['Una ensalada sin atún', 'Una ensalada con atún', 'Un pescado', 'Una sopa'], '«He pedido la ensalada sin atún.»'],
     ['¿Por qué no puede comerla?', ['Es alérgica al pescado', 'Está fría', 'Es muy cara', 'No tiene hambre'], '«No puedo comer pescado, soy alérgica.»'],
     ['¿Qué significa «invita la casa»?', ['Es gratis', 'Es casero', 'Es para llevar', 'Es a domicilio'], '«invita la casa» — restoranın hesabına, pulsuz.']]);
  ls('a2-7', 'a2', 'Qatar gecikir', ['f|Megafonía|Atención: el tren con destino Zaragoza llegará con cuarenta minutos de retraso.', 'm|Pablo|¡Vaya! En Zaragoza tengo que tomar otro tren para Barcelona.', 'f|Empleada|No se preocupe. Su billete vale también para el siguiente.', 'm|Pablo|¿A qué hora sale?', 'f|Empleada|A las once y veinte, de la vía cuatro.', 'm|Pablo|¿Y llegaré a Barcelona antes de comer?', 'f|Empleada|Sí, llega a la una menos diez.'],
    [['¿Cuánto retraso tiene el tren?', ['Cuarenta minutos', 'Diez minutos', 'Veinte minutos', 'Cuatro horas'], '«con cuarenta minutos de retraso».'],
     ['¿Adónde va Pablo al final?', ['A Barcelona', 'A Zaragoza', 'A Madrid', 'A Valencia'], 'Saraqosada yalnız qatar dəyişir.'],
     ['¿A qué hora llega a Barcelona?', ['A las 12:50', 'A las 13:10', 'A las 11:20', 'A las 12:40'], '«a la una menos diez» — birə on dəqiqə qalmış, 12:50.']]);
  ls('a2-8', 'a2', 'Ad günü hədiyyəsi', ['f|Elena|Mañana es el cumpleaños de Mateo. ¿Qué le regalamos?', 'm|Kamran|¿Un libro? Le gusta leer.', 'f|Elena|Ya se lo regalamos el año pasado.', 'm|Kamran|Es verdad. ¿Y dos entradas para el concierto?', 'f|Elena|¡Buena idea! Pero son más caras que un libro.', 'm|Kamran|Las compramos con Sara y así gastamos menos.', 'f|Elena|Perfecto. La llamo ahora mismo.'],
    [['¿Qué le regalaron el año pasado?', ['Un libro', 'Dos entradas', 'Un disco', 'Nada'], '«Ya se lo regalamos el año pasado» — kitabı.'],
     ['¿Qué problema tienen las entradas?', ['Cuestan más', 'Ya no quedan', 'A Mateo no le gustan', 'El concierto está lejos'], '«son más caras que un libro».'],
     ['¿A quién llama Elena?', ['A Sara', 'A Mateo', 'A Kamran', 'Al teatro'], '«La llamo ahora mismo» — «la» = Saranı.']]);

  rd('a2-1', 'a2', 'Un año en Valencia', 'Cuando llegué a Valencia no conocía a nadie. Era enero, llovía y la ciudad me parecía triste. Los primeros días comía sola y llamaba a casa todas las noches. Un día, en clase de español, conocí a Ana, una chica polaca, y nos hicimos amigas enseguida. Con ella descubrí los mercados, la playa en invierno y las naranjas de verdad. En primavera encontré trabajo en una librería. Ha pasado un año y Valencia ya no me parece triste: ahora es mi ciudad.',
    { 'conocía': 'tanıyırdım', 'parecía': 'görünürdü', 'triste': 'kədərli, qüssəli', 'sola': 'tək', 'hicimos': 'olduq (nos hicimos amigas — dostlaşdıq)', 'enseguida': 'dərhal', 'descubrí': 'kəşf etdim', 'librería': 'kitab mağazası', 'pasado': 'keçib (ha pasado)' },
    [['¿Cómo se sentía al principio?', ['Sola', 'Feliz', 'Enfadada', 'Tranquila'], '«comía sola y llamaba a casa todas las noches».'],
     ['¿Dónde conoció a Ana?', ['En clase de español', 'En la librería', 'En el mercado', 'En la playa'], '«en clase de español, conocí a Ana».'],
     ['¿Qué piensa ahora de Valencia?', ['Es su ciudad', 'Es muy triste', 'Es demasiado cara', 'Quiere irse'], '«ahora es mi ciudad».']]);
  rd('a2-2', 'a2', 'Receta: gazpacho', 'El gazpacho es una sopa fría del sur de España, perfecta para el verano. Para cuatro personas necesitas un kilo de tomates maduros, medio pepino, un pimiento verde, un diente de ajo, aceite de oliva, vinagre y sal. Lava y corta las verduras. Pon todo en la batidora con un vaso de agua fría y bátelo bien. Añade el aceite poco a poco, un poco de vinagre y la sal. Déjalo en la nevera dos horas: no lo sirvas nunca caliente. Puedes acompañarlo con trozos de pan.',
    { 'maduros': 'yetişmiş', 'pepino': 'xiyar', 'pimiento': 'bibər', 'ajo': 'sarımsaq', 'vinagre': 'sirkə', 'batidora': 'blender', 'añade': 'əlavə et', 'nevera': 'soyuducu', 'sirvas': 'vermə (no lo sirvas)', 'trozos': 'parçalar' },
    [['¿Qué es el gazpacho?', ['Una sopa fría', 'Un postre', 'Un pescado', 'Una bebida caliente'], '«una sopa fría del sur de España».'],
     ['¿Cuánto tiempo está en la nevera?', ['Dos horas', 'Media hora', 'Una noche', 'Cuatro horas'], '«Déjalo en la nevera dos horas».'],
     ['¿Qué no hay que hacer nunca?', ['Servirlo caliente', 'Añadir vinagre', 'Lavar las verduras', 'Comerlo con pan'], '«no lo sirvas nunca caliente».']]);
  rd('a2-3', 'a2', 'El tren equivocado', 'El verano pasado Farid quería ir de Madrid a Toledo. Llegó tarde a la estación, corrió y subió al primer tren que vio. Estaba contento: se puso los auriculares y se durmió. Dos horas después se despertó, miró por la ventana y vio el mar. ¡Era el tren equivocado! Iba a Alicante. El revisor sonrió y le dijo: «Pasa mucho». Farid pasó la tarde en la playa y volvió por la noche. Siempre dice que fue el mejor día de sus vacaciones.',
    { 'equivocado': 'səhv, yanlış', 'corrió': 'qaçdı', 'subió': 'mindi', 'auriculares': 'qulaqcıqlar', 'durmió': 'yuxuya getdi (se durmió)', 'despertó': 'oyandı', 'revisor': 'nəzarətçi', 'sonrió': 'gülümsədi', 'volvió': 'qayıtdı' },
    [['¿Adónde quería ir Farid?', ['A Toledo', 'A Alicante', 'A Madrid', 'A la playa'], '«quería ir de Madrid a Toledo».'],
     ['¿Cómo descubrió el error?', ['Vio el mar', 'Preguntó a un pasajero', 'Miró el billete', 'Oyó un anuncio'], '«miró por la ventana y vio el mar».'],
     ['¿Cómo terminó el día?', ['Muy bien', 'Con una multa', 'Sin maleta', 'En Toledo'], '«fue el mejor día de sus vacaciones».']]);
  rd('a2-4', 'a2', 'Comer a la española', 'En España las comidas tienen su propio horario. El desayuno es pequeño: un café y una tostada. Sobre las dos o las tres se come, y es la comida más importante del día. La cena no empieza antes de las nueve. Muchos restaurantes ofrecen al mediodía un «menú del día» con primero, segundo, pan, bebida y postre a buen precio. Entre horas la gente toma tapas, platos pequeños para compartir. Después de comer nadie se levanta enseguida: ese rato de conversación se llama «sobremesa».',
    { 'propio': 'öz', 'sobre': 'təxminən (sobre las dos)', 'antes': 'əvvəl', 'ofrecen': 'təklif edirlər', 'tapas': 'kiçik qəlyanaltılar', 'compartir': 'bölüşmək', 'levanta': 'qalxır (se levanta)', 'rato': 'bir müddət', 'sobremesa': 'yeməkdən sonrakı süfrə söhbəti' },
    [['¿Cuál es la comida más importante?', ['La del mediodía', 'El desayuno', 'La cena', 'Las tapas'], 'Saat iki-üç radələrindəki yemək: «es la comida más importante del día».'],
     ['¿Cuándo se cena?', ['Después de las nueve', 'A las seis', 'A las siete y media', 'Antes de las ocho'], '«La cena no empieza antes de las nueve.»'],
     ['¿Qué es la sobremesa?', ['La conversación después de comer', 'Un postre', 'El menú del día', 'Una mesa grande'], '«ese rato de conversación se llama «sobremesa»».']]);
  rd('a2-5', 'a2', 'Aviso a los vecinos', 'Estimados vecinos: les informamos de que el martes 14 y el miércoles 15 el ascensor no funcionará por trabajos de mantenimiento. Los técnicos trabajarán de ocho a cinco. Si alguien necesita ayuda con la compra, puede llamar al portero. También les recordamos que no se pueden dejar bicicletas en la entrada: para eso está el patio. Sentimos las molestias. La administradora',
    { 'estimados': 'hörmətli', 'funcionará': 'işləyəcək', 'mantenimiento': 'texniki baxış, təmir', 'compra': 'bazarlıq', 'portero': 'qapıçı', 'dejar': 'qoymaq', 'entrada': 'giriş', 'patio': 'həyət', 'molestias': 'narahatlıq' },
    [['¿Qué no funcionará?', ['El ascensor', 'La luz', 'El agua', 'La puerta'], '«el ascensor no funcionará».'],
     ['¿Quién ayuda con la compra?', ['El portero', 'Los técnicos', 'La administradora', 'Los vecinos'], '«puede llamar al portero».'],
     ['¿Dónde se dejan las bicicletas?', ['En el patio', 'En la entrada', 'En el ascensor', 'En la calle'], '«para eso está el patio».']]);
  rd('a2-6', 'a2', 'Mi primer trabajo', 'Empecé a trabajar a los dieciocho años en una heladería. Al principio lo hacía todo mal: daba mal el cambio y se me caían los helados. El dueño, don Alberto, nunca se enfadaba. Siempre decía: «Mira, escucha y prueba otra vez». Un mes después yo era la más rápida. Allí aprendí a hablar con todo tipo de gente y a sonreír cuando estaba cansada. Hoy soy abogada, pero cuando tengo un cliente difícil todavía me acuerdo de los consejos de don Alberto.',
    { 'heladería': 'dondurma dükanı', 'cambio': 'pulun qalığı', 'caían': 'düşürdü (se me caían)', 'dueño': 'sahib', 'enfadaba': 'əsəbiləşirdi (se enfadaba)', 'prueba': 'cəhd et', 'sonreír': 'gülümsəmək', 'abogada': 'vəkil (qadın)', 'acuerdo': 'xatırlayıram (me acuerdo)', 'consejos': 'məsləhətlər' },
    [['¿Cómo era don Alberto?', ['Paciente', 'Estricto', 'Perezoso', 'Nervioso'], '«nunca se enfadaba» — səbirli idi.'],
     ['¿En qué trabaja ella hoy?', ['Es abogada', 'Vende helados', 'Es profesora', 'Es la dueña'], '«Hoy soy abogada».'],
     ['¿Qué aprendió allí?', ['A hablar con todo tipo de gente', 'A hacer helados en casa', 'A cocinar', 'A conducir'], '«Allí aprendí a hablar con todo tipo de gente».']]);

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
      ['El jueves trabajo en casa.', 'Cümə axşamı evdə işləyirəm.', '«j» — «x»: «XUE-ves», «tra-BA-xo».']],
    a2: [
      ['Ayer fui a la playa con mis amigos.', 'Dünən dostlarımla çimərliyə getdim.', '«ll» İspaniyanın çox yerində «y» kimidir; «playa» — «PLA-ya».'],
      ['De pequeño jugaba en la calle.', 'Uşaq olanda küçədə oynayırdım.', '«j» — «x»: «xu-QA-ba»; sait arasında «b» yumşaqdır.'],
      ['Me levanto a las siete y media.', 'Saat yeddi yarımda dururam.', '«levanto» — «le-BAN-to»: «v» və «b» eyni oxunur.'],
      ['¿Has estado alguna vez en España?', 'Heç İspaniyada olmusan?', '«h» oxunmur: «as es-TA-do». Sonda ton qalxır.'],
      ['Madrid es más grande que Sevilla.', 'Madrid Sevilyadan böyükdür.', '«que» — «ke»: «u» oxunmur.'],
      ['Mañana te llamaré por teléfono.', 'Sabah sənə telefonla zəng edəcəyəm.', '«llamaré» — vurğu sondadır: «ya-ma-RE».'],
      ['¿Podría ayudarme, por favor?', 'Mənə kömək edə bilərdinizmi, zəhmət olmasa?', '«podría» — vurğu «dri»dədir: «po-DRİ-a».'],
      ['Me duele la cabeza desde ayer.', 'Dünəndən başım ağrıyır.', '«duele» — «DUE-le», «cabeza» — «ka-BE-sa».'],
      ['Se lo digo mañana.', 'Bunu ona sabah deyərəm.', 'Üç sözü bir nəfəsə de: «se-lo-Dİ-qo».'],
      ['El perro de Ramón corre rápido.', 'Ramonun iti sürətlə qaçır.', '«rr» və sözün əvvəlində «r» güclü titrəyir: «PE-rro», «ra-MON».']]
  };

  window.WRITEP = {
    a1: [
      { t: 'Özünü təqdim et: adın, yaşın, haralı olduğun və nə ilə məşğul olduğun (3–5 cümlə).', k: ['Me llamo…', 'Tengo … años', 'Soy de…', 'Estudio / Trabajo…', 'Me gusta…'], s: 'Me llamo Aysel y tengo veintiún años. Soy de Bakú, en Azerbaiyán. Estudio idiomas en la universidad. Me gusta leer y escuchar música.', c: ['Yaşı «tener» ilə yazdım: tengo … años', '«años» sözündə ñ var', 'Fellər «yo» formasındadır'] },
      { t: 'Ailəni təsvir et: neçə nəfərdir, kim nə işləyir (4–5 cümlə).', k: ['En mi familia somos…', 'Mi padre / Mi madre…', 'es médico / profesora', 'se llama…', 'Tiene … años'], s: 'En mi familia somos cuatro. Mi padre se llama Rauf y es médico. Mi madre es profesora. Mi hermano tiene quince años y va a la escuela. Los domingos siempre comemos juntos.', c: ['Peşəni artiklsız yazdım: es médico', 'Sifətlərin cinsi uyğundur', 'Hər cümlədə fel var'] },
      { t: 'Adi gününü yaz: səhərdən axşama nə edirsən? (4–6 cümlə)', k: ['Por la mañana…', 'A las siete…', 'Después…', 'Por la tarde…', 'Por la noche…'], s: 'Por la mañana me levanto a las siete y desayuno. Después voy al trabajo en metro. A la una como con mis compañeros. Por la tarde trabajo hasta las seis. Por la noche ceno y veo una película.', c: ['Saatlarda «a las» yazdım (birdə «a la una»)', 'a + el → al yazdım', '«después» kimi bağlayıcı işlətdim'] },
      { t: 'Dostuna qısa mesaj yaz: şənbə kinoya dəvət et, vaxtı və yeri de.', k: ['¡Hola!', '¿Estás libre el sábado?', '¿Vamos al cine?', 'La película empieza a las…', 'Quedamos delante de…'], s: '¡Hola, Marcos! ¿Estás libre el sábado? ¿Vamos al cine? La película empieza a las ocho. Quedamos a las siete y media delante del cine. ¡Un abrazo! Leyla', c: ['Sual və nida işarəsini əvvələ də qoydum: ¿ ¡', 'Günü, vaxtı və yeri yazdım', 'Salam və sonluq var'] }],
    a2: [
      { t: 'Keçən tətilini danış: hara getdin, nə etdin, necə idi? (5–7 cümlə)', k: ['El verano pasado…', 'fui a…', 'Visitamos…', 'Hacía calor', 'Fue…'], s: 'El verano pasado fui a Sheki con mi familia. Salimos en coche por la mañana. Visitamos el palacio y comimos muy bien. Hacía calor, pero por la noche hacía fresco. La gente era muy amable. ¡Fueron unas vacaciones preciosas!', c: ['Hadisələr indefinido-dadır (fui, comimos)', 'Hava və təsvir imperfecto-dadır (hacía, era)', 'Yerləri «a» və «en» ilə düzgün yazdım'] },
      { t: 'Uşaqlığında necə idin? Harada yaşayırdın, nə oynayırdın? (5–7 cümlə)', k: ['De pequeño / pequeña…', 'vivía en…', 'jugaba…', 'normalmente', 'me gustaba'], s: 'De pequeño vivía en un pueblo cerca del río. Mi casa era vieja, pero muy bonita. Normalmente jugaba al fútbol con los vecinos. Era tímido, pero tenía muchos amigos. También me gustaba leer cómics. Por la noche mi abuela nos contaba historias.', c: ['Vərdişləri imperfecto ilə yazdım', '-ía formalarında vurğu işarəsi var', 'Ən azı bir zaman sözü var'] },
      { t: 'Gələcək planlarını yaz: beş ildən sonra harada olacaqsan? (5–6 cümlə)', k: ['Dentro de cinco años…', 'tendré', 'viviré', 'trabajaré', 'Si tengo tiempo…', 'Me gustaría…'], s: 'Dentro de cinco años tendré treinta años. Trabajaré en una empresa grande y hablaré bien español. Quizás viviré en Madrid. Si tengo tiempo, viajaré por América. También me gustaría tener una casa con jardín.', c: ['Gələcək formalarda vurğu işarəsi var (-é, -á)', '«si»dən sonra indiki zaman yazdım', '«me gustaría» + məsdər işlətdim'] },
      { t: 'Otelə e-poçt yaz: otaq rezerv et və iki sual ver.', k: ['Buenos días:', 'Me gustaría reservar…', 'del … al …', '¿Podría decirme si…?', 'Un saludo'], s: 'Buenos días: Me gustaría reservar una habitación doble del diez al catorce de mayo. ¿Podría decirme si el desayuno está incluido y si hay aparcamiento? También quisiera saber el precio total. Muchas gracias. Un saludo, Kamran Aliyev', c: ['«usted» formasında yazdım', 'Tarixləri «del … al …» ilə göstərdim', 'Nəzakətlə bitirdim'] }]
  };
})();
