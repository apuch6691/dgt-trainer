const trafficRules = 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514';

// Each question has a permanent ID, Spanish prompt, Russian translation,
// three Spanish options, a zero-based answer, and a Russian explanation.
const curriculum = {
  3: {
    title: 'Как определить городской лимит',
    source: [trafficRules + '#a50', 'RGC, ст. 50'],
    paragraphs: [
      'Сначала посмотри на знаки. Если действует общий городской лимит, определи устройство улицы: 20 км/ч при единой платформе тротуара и проезжей части, 30 км/ч при одной полосе на направление, 50 км/ч при двух и более полосах на направление.',
      'Считай полосы по направлению движения. Полосы, выделенные для отдельных категорий участников или общественного транспорта, в этот подсчёт не входят.',
      'Travesía — участок дороги через населённый пункт. Для него предусмотрен отдельный общий лимит 50 км/ч. На экзамене сначала определи тип дороги и проверь, нет ли специального ограничения.'
    ],
    questions: [
      ['speed-shared-surface', '¿Qué límite genérico tiene una calle con acera y calzada en una plataforma única?', 'Какой общий лимит на улице с единой платформой тротуара и проезжей части?', ['30 km/h', '20 km/h', '50 km/h'], 1, 'При единой платформе действует общий лимит 20 км/ч.'],
      ['speed-bus-lane', 'En una calle con un carril ordinario y un carril bus en cada sentido, ¿qué límite genérico se aplica?', 'На улице по одной обычной полосе и по одной автобусной полосе в каждом направлении. Какой общий лимит?', ['50 km/h', '40 km/h', '30 km/h'], 2, 'Выделенные автобусные полосы не учитываются.'],
      ['speed-two-each', 'Una avenida urbana tiene dos carriles ordinarios en cada sentido. ¿Cuál es su límite genérico?', 'На городском проспекте две обычные полосы в каждом направлении. Какой общий лимит?', ['50 km/h', '30 km/h', '20 km/h'], 0, 'При двух и более обычных полосах на направление общий лимит составляет 50 км/ч.'],
      ['speed-count-direction', 'En una calle de doble sentido hay dos carriles ordinarios en total, uno para cada sentido. ¿Cómo se cuentan?', 'На двусторонней улице две обычные полосы всего, по одной в каждом направлении. Как их считать?', ['Como dos carriles por sentido', 'Como un carril por sentido', 'No se cuentan si hay línea continua'], 1, 'Для городского лимита полосы считают отдельно по каждому направлению.'],
      ['speed-posted-lower', 'Si una avenida tiene un límite genérico de 50 km/h y una señal vigente de 30, ¿cuál es la velocidad máxima?', 'На проспекте общий лимит 50 км/ч и действует знак 30. Какова максимальная скорость?', ['50 km/h', '40 km/h', '30 km/h'], 2, 'На обозначенном участке действует ограничение, указанное на знаке.'],
      ['speed-travesia', '¿Cuál es el límite genérico en una travesía?', 'Какой общий лимит на участке дороги через населённый пункт, обозначаемом термином travesía?', ['50 km/h', '30 km/h', '90 km/h'], 0, 'Для travesías установлен отдельный общий лимит 50 км/ч.']
    ]
  },
  7: {
    title: 'Кто проезжает первым',
    source: [trafficRules + '#a56', 'RGC, ст. 56–59 и 67–69'],
    paragraphs: [
      'На перекрёстке сначала проверь, чем регулируется проезд. STOP требует полной остановки. При ceda el paso остановись, если иначе невозможно безопасно уступить.',
      'На нерегулируемом перекрёстке уступи тому, кто приближается справа. Исключения: транспорт на дороге с покрытием перед выезжающим с грунтовой дороги, рельсовый транспорт, участники внутри кругового перекрёстка и транспорт на автомагистрали или autovía перед въезжающим.',
      'Уступить — значит дождаться момента, когда твой манёвр не вынудит другого водителя резко менять скорость или траекторию. Даже при своём приоритете дождись свободного выезда с перекрёстка. При приближении спецтранспорта в срочном рейсе освободи ему путь с учётом обстановки.'
    ],
    questions: [
      ['priority-right', 'Dos turismos llegan a un cruce sin señales entre vías pavimentadas. ¿A cuál debe ceder el paso usted?', 'Две легковые машины подъезжают к перекрёстку дорог с покрытием без знаков. Кому вы уступаете?', ['Al que llega por la derecha', 'Al que llega por la izquierda', 'Al que lleva más velocidad'], 0, 'На равнозначном перекрёстке без сигналов уступают приближающемуся справа.'],
      ['priority-paved', 'Usted sale de un camino sin pavimentar y un coche llega por su izquierda por una vía pavimentada. No hay señales. ¿Quién tiene preferencia?', 'Вы выезжаете с грунтовой дороги. Слева приближается машина по дороге с покрытием. Знаков нет. У кого приоритет?', ['Usted, por estar a su derecha', 'El coche de la vía pavimentada', 'Quien señalice primero'], 1, 'Дорога с покрытием имеет преимущество перед грунтовой.'],
      ['priority-tram', 'En un cruce sin señalizar, un tranvía se acerca por la izquierda. ¿Quién tiene prioridad?', 'На перекрёстке без знаков слева приближается трамвай. У кого приоритет?', ['El turismo', 'Quien llegue a mayor velocidad', 'El tranvía'], 2, 'Рельсовый транспорт имеет приоритет на таком перекрёстке.'],
      ['priority-roundabout', 'Sin señales que indiquen otra cosa, ¿a quién cede al entrar en una glorieta?', 'Кому уступить при въезде на круговой перекрёсток, если знаки не устанавливают иной порядок?', ['A los vehículos que ya circulan por ella', 'Solo a los vehículos que entran detrás de usted', 'A nadie si entra desde la derecha'], 0, 'Приоритет у тех, кто уже движется внутри круга.'],
      ['priority-motorway-entry', 'Al incorporarse a una autovía, ¿qué vehículos tienen preferencia?', 'У кого приоритет при въезде на autovía?', ['Los que circulan por el ramal de entrada', 'Los que ya circulan por la autovía', 'Los vehículos más pesados'], 1, 'Въезжающий уступает движущимся по autovía.'],
      ['priority-blocked-exit', 'El semáforo está en verde, pero una retención le obligaría a quedarse en mitad del cruce. ¿Qué debe hacer?', 'Горит зелёный, но из-за затора вы остановитесь посреди перекрёстка. Как поступить?', ['Entrar hasta alcanzar al vehículo de delante', 'Entrar y encender las luces de emergencia', 'Esperar antes de entrar'], 2, 'Дождись свободного выезда, чтобы не перекрыть поперечное движение.'],
      ['priority-yield-braking', 'Si al incorporarse obliga al vehículo con prioridad a frenar bruscamente, ¿ha cedido el paso correctamente?', 'Вы выехали и вынудили машину с приоритетом резко затормозить. Вы правильно уступили дорогу?', ['No', 'Sí, si indicó la maniobra', 'Sí, si terminó de incorporarse'], 0, 'Нельзя начинать манёвр, если он вынудит водителя с приоритетом резко менять скорость или траекторию.'],
      ['priority-yield-empty', 'Ante un ceda el paso, con visibilidad suficiente y sin tráfico en la vía preferente, ¿es obligatoria la detención completa?', 'Перед знаком «Уступите дорогу» обзор достаточный, транспорта на главной нет. Обязательна ли полная остановка?', ['Sí, siempre', 'No, si puede ceder el paso sin detenerse', 'Solo de día'], 1, 'При ceda el paso остановка нужна, когда без неё нельзя безопасно уступить.']
    ]
  },
  8: {
    title: 'Сигналы регулировщика',
    source: [trafficRules + '#a133', 'RGC, ст. 133 и приложение I, п. 1.1–1.2'],
    paragraphs: [
      'Указание регулировщика важнее временных сигналов, светофора, вертикальных знаков и разметки. При противоречии между сигналами одного типа действует более строгий.',
      'Если регулировщик поднимает руку вертикально, приближающиеся должны остановиться. Водитель продолжает движение, если уже въехал на перекрёсток или остановиться достаточно безопасно невозможно. При горизонтально вытянутой руке остановка нужна тем, чьё направление пересекает направление руки. Если регулировщик опустил её, но не изменил позу и не подал другого сигнала, требование сохраняется.',
      'Покачивание красным или жёлтым фонарём требует остановки тех, кому адресован сигнал. Движение вытянутой рукой вверх-вниз требует снизить скорость у водителей, приближающихся со стороны этой руки перпендикулярно ей. Серия коротких свистков означает остановку, длинный свисток разрешает возобновить движение.',
      'Красный флаг на машине закрывает проезжую часть после её проезда, за исключением сопровождаемых участников. Зелёный открывает дорогу, жёлтый предупреждает об опасности или требует повышенного внимания. Постоянно опущенная под углом рука из служебной машины предписывает адресату остановиться справа.'
    ],
    questions: [
      ['agent-over-green', 'El semáforo está en verde, pero el agente le ordena detenerse. ¿Qué debe hacer?', 'Горит зелёный, но регулировщик требует остановиться. Что делать?', ['Continuar con precaución', 'Detenerse', 'Seguir al coche de delante'], 1, 'Указание регулировщика имеет приоритет над светофором.'],
      ['agent-vertical-inside', 'Ya circula dentro del cruce cuando el agente levanta verticalmente el brazo. ¿Le obliga ese gesto a detenerse allí?', 'Вы уже на перекрёстке, когда регулировщик поднимает руку вертикально. Обязаны ли вы остановиться там?', ['Sí, en el acto', 'Sí, antes de salir del cruce', 'No'], 2, 'Этот жест не обязывает останавливаться тех, кто уже въехал на перекрёсток.'],
      ['agent-vertical-safety', 'Si no puede detenerse con seguridad suficiente al ver el brazo levantado verticalmente, ¿está obligado a frenar de inmediato?', 'Регулировщик поднял руку вертикально, но безопасно остановиться невозможно. Нужно ли немедленно тормозить?', ['No', 'Sí, en cualquier caso', 'Sí, si no hay línea de detención'], 0, 'Для водителей действует исключение, если достаточно безопасная остановка невозможна.'],
      ['agent-horizontal-crossing', 'Usted se acerca al agente desde una dirección que corta la de su brazo extendido horizontalmente. ¿Qué debe hacer?', 'Вы приближаетесь с направления, пересекающего направление горизонтально вытянутой руки регулировщика. Что делать?', ['Solo reducir la velocidad', 'Detenerse', 'Continuar si no hay peatones'], 1, 'Горизонтальный жест требует остановки участников с пересекающихся направлений.'],
      ['agent-horizontal-lowered', 'El agente baja el brazo que extendía horizontalmente, pero mantiene la posición y no da otra señal. ¿Sigue vigente la orden de detenerse?', 'Регулировщик опустил вытянутую горизонтально руку, остался в той же позе и не подал другого сигнала. Остановка всё ещё обязательна?', ['No, el gesto termina al bajar el brazo', 'Solo si hay un semáforo en rojo', 'Sí'], 2, 'Запрет сохраняется до смены положения регулировщика или нового сигнала.'],
      ['agent-swinging-light', 'Un agente balancea una luz amarilla dirigida hacia usted. ¿Qué le indica?', 'Регулировщик покачивает жёлтым фонарём в вашу сторону. Что это означает?', ['Que debe detenerse', 'Que puede pasar primero', 'Que solo debe bajar la velocidad'], 0, 'Покачивание жёлтым или красным фонарём требует остановки адресата.'],
      ['agent-arm-slow', 'Se aproxima por el lado del brazo del agente y perpendicularmente a él. El agente mueve ese brazo extendido de arriba abajo. ¿Qué debe hacer?', 'Вы приближаетесь со стороны вытянутой руки регулировщика перпендикулярно ей. Он двигает рукой вверх-вниз. Что делать?', ['Detener el vehículo siempre', 'Reducir la velocidad', 'Mantener la velocidad'], 1, 'Движение руки вверх-вниз предписывает снизить скорость.'],
      ['agent-whistle-short', '¿Qué ordena una serie de silbidos cortos y seguidos de un agente?', 'Что означает серия коротких частых свистков регулировщика?', ['Reanudar la marcha', 'Cambiar de carril', 'Detener los vehículos'], 2, 'Серия коротких свистков требует остановки.'],
      ['agent-whistle-long', 'Tras detenerse por indicación del agente, ¿qué indica un toque largo de silbato?', 'Вы остановились по команде регулировщика. Что означает длинный свисток?', ['Reanudar la marcha', 'Detener el motor', 'Dar marcha atrás'], 0, 'Длинный свисток означает возобновление движения.'],
      ['agent-flag-red', 'Pasa un vehículo que porta una bandera roja. Usted no forma parte de su escolta ni circula acompañado por los agentes. ¿Qué indica la bandera?', 'Проехала машина с красным флагом. Регулировщики вас не сопровождают. Что означает флаг?', ['Puede seguir si circula despacio', 'La calzada queda temporalmente cerrada', 'La calzada vuelve a estar abierta'], 1, 'Красный флаг временно закрывает проезжую часть с момента проезда этой машины.'],
      ['agent-flag-green', '¿Qué indica el paso de un vehículo con bandera verde tras un cierre temporal de la calzada?', 'Что означает проезд машины с зелёным флагом после временного закрытия проезжей части?', ['Que el cierre empieza ahora', 'Que solo pueden pasar vehículos escoltados', 'Que se reabre la calzada'], 2, 'После проезда машины с зелёным флагом движение вновь открыто.'],
      ['agent-flag-yellow', '¿Qué indica la bandera amarilla que muestra un agente desde un vehículo?', 'Что означает жёлтый флаг, который регулировщик показывает из машины?', ['Extreme la atención', 'La calzada está cerrada', 'Adelante al vehículo del agente'], 0, 'Жёлтый флаг предупреждает об опасности или требует повысить внимание.'],
      ['agent-vehicle-arm-stop', 'Desde un vehículo, un agente le señala con el brazo fijo e inclinado hacia abajo. ¿Dónde debe detenerse?', 'Из машины регулировщик подаёт вам сигнал неподвижной рукой, направленной вниз под углом. Где остановиться?', ['En el centro de la calzada', 'En el lado derecho', 'En el lado izquierdo'], 1, 'Адресат сигнала должен остановиться справа.']
    ]
  }
};
