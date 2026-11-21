---
title: 'Puerto fantasma'
caseCode: 'ABI · 01'
format: 'dossier'
status: 'abierto'
clasificacion: 'CASO DE SERIE'
summary: 'Un yate que figura fondeado en Chipre emite tráfico cifrado a trescientos metros de la torre de Puerto Banús. Abigaíl cierra el portátil de la agencia y baja al pantalán antes de que amanezca.'
eyebrow: 'Abigaíl Pérez, Detective & Hacker · Caso 01'
cover: '/images/characters/abigail-perez.jpg'
relatedFiltracion: 'la-sota-de-corazones'
relatedFichas:
  - abigail-perez
  - el-detective
order: 1
year: 2022
decade: 'Marbella · 03:40 h'
visibilidad: 'publico'
storyKind: 'relato'
storySeries: 'abigail'
excludeFromChronology: true
novelOrigin: 'Relato inédito de la serie Abigaíl Pérez, Detective & Hacker'
boqueronIntro:
  duration: '0:24'
  hook: 'El jefe pone la cara en las reuniones caras, pero alguien tiene que vaciar los servidores antes del desayuno. A las cuatro de la mañana, en Puerto Banús, Abigaíl Pérez trabaja con un portátil negro y las llaves que nadie le ha dado.'
preguntaAbierta: '¿Para quién movía realmente las carteras frías la gestora suiza que operaba a bordo del Astarté II?'
---

### 01 · La partida de las tres y veinte

A las tres y veinte de la madrugada mi jefe me debía veinte euros y un caballo. En la pantalla secundaria todavía parpadeaba el tablero de Lichess con su usuario —*Capablanca*, qué poca vergüenza tiene para ponerse ese nombre— clavado en un jaque mate en cuatro jugadas que él había preferido dejar en pausa antes de bajar a por hielo. En la agencia de Ricardo Soriano siempre hace demasiado calor en julio; el aparato del aire acondicionado lleva dos veranos soltando un claqueteo de ventilador viejo cada vez que intenta bajar de veinticinco grados, y encima de la mesa del fondo aún humeaba la taza de manzanilla con la que el jefe finge que ya se ha retirado por hoy.

Yo llevaba desde la medianoche siguiendo una anomalía bastante más entretenida que su defensa siciliana.

Tres días atrás, el abogado de una aseguradora de Zúrich nos había dejado un anticipo en efectivo para localizar cuatro millones de euros evaporados de una promotora de Estepona. Sobre el papel, el dinero había saltado por tres sociedades instrumentales en Gibraltar y había terminado en la cuenta de armador de un sesenta pies con bandera de las Islas Caimán: el *Astarté II*. Según el registro del AIS marítimo, el barco llevaba diez días fondeado frente a Limassol, al otro lado del Mediterráneo. Según el barrido de subredes que acababa de escupirme la consola de Debian, el certificado TLS del router privado de a bordo llevaba cuarenta minutos renovando sesión a través de una antena repetidora situada en la dársena de levante de Puerto Banús.

Cloné la dirección MAC en una tarjeta externa, guardé el ThinkPad y la antena direccional Alfa en la mochila de lona y dejé una nota escrita con rotulador rojo encima del teclado del jefe: *«Thf6+ y pierdes la dama. No me esperes despierta; voy al puerto a cobrar lo de Zúrich»*.

### 02 · El atraque cuarenta y cuatro

Puerto Banús a las cuatro menos cuarto huele a gasóleo tibio, a ginebra derramada sobre teca recién baldeada y a perfume caro que empieza a agriarse con el relente. A esa hora los porteros de las discotecas de segunda línea fuman apoyados en las vallas de latón y los guardias privados de la marina miran más el móvil que las pasarelas.

En el módulo de enseñanza de Alhaurín de la Torre aprendí que nadie le pide papeles a quien camina deprisa con cara de estar haciendo horas extras mal pagadas. Llevaba una gorra oscura, el polo azul marino de una subcontrata de mantenimiento náutico (comprado por doce euros en un polígono de San Pedro de Alcántara) y un rollo de cable coaxial colgando del hombro. Pasé junto a la garita de Capitanía saludando con dos dedos al vigilante del turno de noche; el hombre levantó la barbilla sin pausar el audio de WhatsApp que escuchaba por el auricular.

El *Astarté II* ocupaba el atraque cuarenta y cuatro, aunque alguien había tenido la precaución de desatornillar las letras cromadas del espejo de popa y sustituirlas por una lona gris de astillero. En la cubierta superior no había música ni copas; solo el zumbido seco de los grupos electrógenos refrigerando un rack portátil en el salón principal y la silueta de un tipo con camisa blanca hablando en francés por un teléfono satelital junto a la barandilla de babor.

Me senté en el banco de piedra frente al poste eléctrico del pantalán, a menos de dieciocho metros del casco, abrí el portátil sobre las rodillas y levanté la interfaz en modo monitor.

### 03 · Limpieza en frío

Los hombres que contratan barcos fantasma para vaciar promotoras suelen gastarse una fortuna en abogados panameños y ahorrar en el administrador de sistemas. El cortafuegos del *Astarté II* tenía la puerta trasera de mantenimiento remoto abierta en el puerto 8443 con las credenciales de fábrica del instalador de Antibes; ni siquiera tuve que forzar el handshake.

Entré en el volumen cifrado del servidor local mientras el francés de la cubierta encendía un segundo cigarrillo. Dentro no solo estaban los cuatro millones de la promotora de Estepona: había un libro mayor completo con diecinueve carteras frías de Monero, copias de pasaportes diplomáticos escaneados en alta resolución y tres actas notariales firmadas en Marbella donde salían dos apellidos que al jefe le iban a quitar el sueño durante el resto del mes (uno de ellos vinculado a una antigua filial de *Canaan Investments*).

Volqué los dieciocho gigabytes en una unidad SSD cifrada, programé un script de tres líneas para que el router del barco enviase a la aseguradora suiza el certificado bancario de las transferencias de Estepona a las ocho en punto de la mañana y borré los registros de acceso del demonio SSH. Cuando el reloj de la consola marcó las 04:19, cerré la tapa del ThinkPad. El tipo de la camisa blanca seguía asomado a babor, convencido de que su barco continuaba en aguas chipriotas.

Cuando entré de vuelta en el despacho de Ricardo Soriano a las cinco menos diez, el jefe estaba despierto frente a mi monitor, con un vaso de ron con hielo y limón en la mano izquierda y la nota del rotulador rojo entre los dedos.

—Has movido el caballo a f6 sin mirar el alfil de c5 —dijo sin levantar la vista del tablero—. Y tienes grasa de amarre en la manga del polo.

Dejé la memoria SSD junto a su vaso y me serví agua fresca del dispensador.

—El alfil estaba clavado desde la jugada diecisiete, jefe. —Encendí la pantalla para que viera la carpeta de *Canaan* descompresa en el escritorio—. Los suizos ya tienen su recibo para pagarnos mañana a primera hora; el resto de lo que había en ese barco te lo regalo para que tengas algo que leer cuando se te acabe la manzanilla.
