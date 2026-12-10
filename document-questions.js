const documentQuestions = [
  {
    "id": "permit-b-light-combination",
    "subtopic": "Категория B и лёгкий прицеп",
    "es": "Su turismo tiene una MMA de 3.400 kg y el remolque, de 750 kg. El enganche y las masas están homologados para esa combinación. ¿Basta el permiso B ordinario?",
    "ru": "Разрешённая максимальная масса (MMA) автомобиля — 3400 кг, прицепа — 750 кг. Сцепное устройство и массы допущены для этого состава. Достаточно ли обычной категории B?",
    "options": [
      "No, hace falta B+E siempre que el total pase de 3.500 kg",
      "Sí, el remolque entra en el límite de 750 kg",
      "Solo si la masa real del conjunto no supera los 3.500 kg"
    ],
    "optionsRu": [
      "Нет, если суммарная MMA больше 3500 кг, всегда нужна B+E",
      "Да, прицеп укладывается в предел 750 кг",
      "Только если фактическая масса состава не превышает 3500 кг"
    ],
    "answer": 1,
    "explanation": "Для автомобиля категории B прицеп с MMA ровно 750 кг входит в разрешённую группу лёгких прицепов. Сумма 4150 кг в этом примере не требует расширения B.",
    "article": "RGCond, ст. 4.2, B.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "effective": "2020-11-12"
  },
  {
    "id": "permit-b-heavy-at-limit",
    "subtopic": "Тяжёлый прицеп в пределах 3500 кг",
    "es": "Un turismo de 2.200 kg de MMA puede remolcar legalmente una caravana de 1.300 kg de MMA. El conjunto tiene una MMA de 3.500 kg. ¿Qué permiso basta?",
    "ru": "Автомобиль с MMA 2200 кг технически допущен к буксировке прицепа-дачи с MMA 1300 кг. MMA состава ровно 3500 кг. Каких прав достаточно?",
    "options": [
      "B ordinario",
      "B con autorización adicional obligatoria",
      "B+E como mínimo"
    ],
    "optionsRu": [
      "Обычной категории B",
      "Обязательно B с дополнительным допуском",
      "Как минимум B+E"
    ],
    "answer": 0,
    "explanation": "Прицеп тяжелее 750 кг по MMA, но состав не превышает 3500 кг. Дополнительный допуск по ст. 5.5 требуется при превышении этой границы.",
    "article": "RGCond, ст. 4.2, B.2; ст. 5.5",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "effective": "2020-11-12"
  },
  {
    "id": "permit-b-extra-authorisation",
    "subtopic": "Допуск для состава до 4250 кг",
    "es": "Con un B sin autorización adicional quiere llevar un turismo de 2.600 kg de MMA y un remolque de 1.400 kg de MMA. El conjunto está homologado para 4.000 kg. ¿Le habilita ya su permiso?",
    "ru": "У вас категория B без дополнительного допуска. MMA автомобиля — 2600 кг, прицепа — 1400 кг, состав технически допущен к 4000 кг. Достаточно ли ваших прав?",
    "options": [
      "Sí, porque el remolque pesa menos que el turismo",
      "Sí, si conduce sin pasajeros",
      "No, para este conjunto el B ordinario por sí solo no basta"
    ],
    "optionsRu": [
      "Да, поскольку прицеп легче автомобиля",
      "Да, если ехать без пассажиров",
      "Нет, для такого состава обычной B недостаточно"
    ],
    "answer": 2,
    "explanation": "При MMA прицепа свыше 750 кг и MMA состава свыше 3500 до 4250 кг включительно нужен дополнительный допуск к категории B либо подходящая более широкая категория. Технический допуск машины его не заменяет.",
    "article": "RGCond, ст. 5.5; ст. 4.2, B.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a5",
    "effective": "2009-12-08"
  },
  {
    "id": "permit-be-trailer-ceiling",
    "subtopic": "Предел категории B+E",
    "es": "El tractor pertenece a la clase B. El remolque tiene una MMA de 3.600 kg y hoy va vacío. ¿Lo cubre un permiso B+E sujeto a los límites ordinarios actuales?",
    "ru": "Тягач относится к категории B. MMA прицепа — 3600 кг, сегодня он пуст. Охватывает ли такой состав категория B+E с обычными действующими пределами?",
    "options": [
      "Sí, el límite de B+E se aplica solo al tractor",
      "Sí, con tal de que el remolque vaya vacío",
      "No, la MMA del remolque supera el límite de B+E"
    ],
    "optionsRu": [
      "Да, предел B+E распространяется только на тягач",
      "Да, если прицеп пуст",
      "Нет, MMA прицепа превышает предел для B+E"
    ],
    "answer": 2,
    "explanation": "В обычной категории B+E установлен предел MMA самого прицепа или полуприцепа — 3500 кг. Разгрузка не меняет его разрешённую максимальную массу.",
    "article": "RGCond, ст. 4.2, B+E",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "effective": "2020-11-12"
  },
  {
    "id": "permit-b-alternative-fuel",
    "subtopic": "Альтернативное топливо",
    "es": "En España conduce con un B de cuatro años. Una furgoneta eléctrica de mercancías sin remolque tiene 4.100 kg de MMA. El exceso sobre 3.500 kg se debe solo al sistema de propulsión y la capacidad de carga no aumenta. ¿Puede acogerse a la excepción del B?",
    "ru": "В Испании вы водите с категорией B, полученной четыре года назад. У грузового электрофургона без прицепа MMA 4100 кг. Превышение 3500 кг вызвано только силовой установкой, грузоподъёмность не увеличена. Применимо ли исключение для B?",
    "options": [
      "No, se exige siempre la clase C1 a partir de 3.501 kg",
      "Sí, se cumplen las condiciones de la excepción",
      "Solo si la furgoneta lleva un remolque ligero"
    ],
    "optionsRu": [
      "Нет, начиная с 3501 кг всегда нужна C1",
      "Да, условия исключения выполнены",
      "Только если фургон буксирует лёгкий прицеп"
    ],
    "answer": 1,
    "explanation": "В Испании для такого грузового автомобиля на альтернативном топливе без прицепа предел составляет 4250 кг, если B получена более двух лет назад. Избыточная масса должна приходиться исключительно на силовую установку по сравнению с обычным аналогом, без увеличения грузоподъёмности.",
    "article": "RGCond, ст. 4.2, B, исключение для грузовых автомобилей",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "effective": "2020-11-12"
  },
  {
    "id": "renew-medical-term",
    "subtopic": "Сокращённый срок по здоровью",
    "es": "Al renovar el B se detecta una enfermedad que hoy permite conducir pero puede agravarse. ¿Qué puede ocurrir con la vigencia?",
    "ru": "При продлении B выявлено заболевание: сейчас оно позволяет водить, но может прогрессировать. Как это может повлиять на срок действия?",
    "options": [
      "Puede fijarse un plazo más corto",
      "Debe concederse un permiso sin fecha de caducidad",
      "Siempre se mantiene el plazo ordinario"
    ],
    "optionsRu": [
      "Можно установить более короткий срок",
      "Обязательно выдаётся бессрочное удостоверение",
      "Всегда сохраняется обычный срок"
    ],
    "answer": 0,
    "explanation": "При выдаче или продлении срок может быть сокращён, если выявленное состояние пока не препятствует вождению, но способно ухудшиться.",
    "article": "RGCond, ст. 12.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a12",
    "effective": "2009-12-08"
  },
  {
    "id": "renew-early-clock",
    "subtopic": "Отсчёт срока при продлении",
    "es": "Su permiso vence el 20 de junio. Solicita la renovación ordinaria el 20 de mayo, sin causa excepcional. ¿Desde qué fecha se cuenta el nuevo período?",
    "ru": "Ваши права истекают 20 июня. Вы подаёте обычное заявление на продление 20 мая, без исключительных обстоятельств. От какой даты отсчитывают новый срок?",
    "options": [
      "Del día en que llegue la tarjeta por correo",
      "Del 20 de mayo",
      "Del 20 de junio"
    ],
    "optionsRu": [
      "С даты доставки карточки по почте",
      "С 20 мая",
      "С 20 июня"
    ],
    "answer": 2,
    "explanation": "При подаче в обычный период до трёх месяцев новый срок отсчитывают от прежней даты окончания. В примере оставшийся месяц сохраняется.",
    "article": "RGCond, ст. 13.1, абз. 3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a13",
    "effective": "2009-12-08"
  },
  {
    "id": "renew-after-lapse",
    "subtopic": "Подача после истечения срока",
    "es": "El B caducó mientras su titular no conducía. No ha perdido puntos ni tiene prohibición de conducir. ¿Le impide la caducidad por sí sola solicitar la prórroga?",
    "ru": "Срок B истёк, пока владелец не водил. Баллы сохранены, запрета на вождение нет. Мешает ли само истечение срока подать на продление?",
    "options": [
      "No, puede solicitar la prórroga con la documentación exigida",
      "Sí, tiene que obtener siempre el B desde cero",
      "Solo se admite la solicitud el mismo día de la caducidad"
    ],
    "optionsRu": [
      "Нет, можно подать заявление с требуемыми документами",
      "Да, категорию B всегда придётся получать заново",
      "Заявление принимают только в сам день истечения"
    ],
    "answer": 0,
    "explanation": "Просроченное удостоверение можно предъявить для продления с установленными документами. До получения действующего разрешения садиться за руль нельзя.",
    "article": "RGCond, ст. 13.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a13",
    "effective": "2009-12-08"
  },
  {
    "id": "foreign-eu-suspended",
    "subtopic": "Приостановленные права ЕС",
    "es": "Un visitante tiene un permiso francés cuya tarjeta aún muestra una fecha futura de caducidad. Francia ha suspendido ese permiso y la suspensión sigue vigente. ¿Puede usarlo en España?",
    "ru": "У гостя из Франции на карточке прав указана будущая дата окончания. Однако Франция приостановила действие удостоверения, и приостановление ещё действует. Можно ли пользоваться им в Испании?",
    "options": [
      "Sí, porque no ha vencido la tarjeta",
      "No, la suspensión impide utilizarlo en España",
      "Sí, durante los primeros seis meses de la visita"
    ],
    "optionsRu": [
      "Да, карточка ещё не просрочена",
      "Нет, приостановление препятствует его использованию в Испании",
      "Да, первые шесть месяцев визита"
    ],
    "answer": 1,
    "explanation": "Испания не признаёт для вождения удостоверение ЕС, действие которого приостановлено в одном из соответствующих государств. Напечатанная дата не отменяет приостановление.",
    "article": "RGCond, ст. 15.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a15",
    "effective": "2009-12-08"
  },
  {
    "id": "foreign-eu-indefinite",
    "subtopic": "Бессрочные права ЕС",
    "es": "Una titular de un B de otro Estado de la UE sin plazo de vigencia establece su residencia normal en España. ¿Cuándo debe renovarlo aquí por carecer de caducidad?",
    "ru": "Владелица бессрочной категории B из другой страны ЕС устанавливает обычное место жительства в Испании. Когда возникает обязанность продлить здесь удостоверение из-за отсутствия срока?",
    "options": [
      "Al cumplirse dos años de residencia normal",
      "Al cumplirse seis meses desde que obtuvo el permiso",
      "Solo al cambiar de vehículo"
    ],
    "optionsRu": [
      "По истечении двух лет обычного проживания",
      "Через шесть месяцев после получения прав",
      "Только при замене автомобиля"
    ],
    "answer": 0,
    "explanation": "Для удостоверения без определённого срока действия два года отсчитывают от установления обычного места жительства в Испании.",
    "article": "RGCond, ст. 15.4, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a15",
    "effective": "2009-12-08"
  },
  {
    "id": "foreign-third-residence",
    "subtopic": "Права третьей страны",
    "es": "Un permiso expedido fuera de la UE y del EEE, admitido en España, sigue vigente y no hay convenio con un plazo distinto. Su titular cumple la edad exigida y acredita residencia normal en España. ¿Desde cuándo se cuentan los seis meses máximos de validez por esta vía?",
    "ru": "Действительные права из страны вне ЕС и ЕЭЗ признаются в Испании, соглашения с иным сроком нет. Водитель достиг нужного возраста и подтвердил обычное место жительства в Испании. От чего отсчитываются максимальные шесть месяцев?",
    "options": [
      "De la compra del primer coche",
      "De la primera vez que le pidan el permiso",
      "De la adquisición de la residencia normal en España"
    ],
    "optionsRu": [
      "С покупки первой машины",
      "С первой проверки прав",
      "С установления обычного места жительства в Испании"
    ],
    "answer": 2,
    "explanation": "При подтверждённом обычном месте жительства срок идёт с его установления. Для отдельных международных соглашений возможен иной срок.",
    "article": "RGCond, ст. 21.2.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a21",
    "effective": "2009-12-08"
  },
  {
    "id": "foreign-sworn-translation",
    "subtopic": "Официальный перевод",
    "es": "Para acogerse al artículo 21.1.b presenta un permiso extranjero no redactado en castellano. ¿Qué traducción de las siguientes cumple el requisito de traducción oficial?",
    "ru": "Чтобы воспользоваться ст. 21.1.b, водитель предъявляет иностранные права, составленные не на испанском языке. Какой из этих переводов соответствует требованию официального перевода?",
    "options": [
      "Una traducción propia firmada por el conductor",
      "Una traducción realizada por un intérprete jurado",
      "Una impresión de un traductor automático"
    ],
    "optionsRu": [
      "Перевод самого водителя с его подписью",
      "Перевод, выполненный присяжным переводчиком",
      "Распечатка машинного перевода"
    ],
    "answer": 1,
    "explanation": "Присяжный переводчик входит в перечень лиц, чей перевод признаётся официальным. Пункт предусматривает и другие уполномоченные органы; перевод сам по себе не подтверждает возраст, срок или право водить.",
    "article": "RGCond, ст. 21.1.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a21",
    "effective": "2009-12-08"
  },
  {
    "id": "itv-private-eight-years",
    "subtopic": "Периодичность ITV",
    "es": "Un turismo M1 de ocho años es de uso particular ordinario. No es histórico, taxi, ambulancia, vehículo escolar ni de autoescuela. ¿Con qué frecuencia le corresponde la ITV periódica?",
    "ru": "Обычной частной легковой машине M1 восемь лет. Она не историческая, не такси, не скорая, не используется для школьных перевозок или автошколы. Как часто ей положен периодический техосмотр ITV?",
    "options": [
      "Cada año",
      "Cada seis meses",
      "Cada dos años"
    ],
    "optionsRu": [
      "Каждый год",
      "Каждые полгода",
      "Каждые два года"
    ],
    "answer": 2,
    "explanation": "Для обычного частного M1 в возрасте восьми лет действует двухлетний интервал. В общем графике для M1 старше десяти лет интервал уже годовой.",
    "article": "RD 920/2017, ст. 6.1, таблица M1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12841#a6",
    "effective": "2018-05-20"
  },
  {
    "id": "itv-early-expiry",
    "subtopic": "Досрочная ITV",
    "es": "La ITV anterior vence el 30 de septiembre. La nueva inspección periódica resulta favorable el 15 de septiembre. ¿A qué fecha se añade el intervalo correspondiente?",
    "ru": "Предыдущая ITV действует до 30 сентября. Следующий периодический осмотр успешно пройден 15 сентября. К какой дате прибавляется очередной интервал?",
    "options": [
      "Al 15 de septiembre",
      "Al 30 de septiembre",
      "Al día en que se pidió cita"
    ],
    "optionsRu": [
      "К 15 сентября",
      "К 30 сентября",
      "К дате записи на осмотр"
    ],
    "answer": 1,
    "explanation": "Осмотр пройден в течение 30 календарных дней до окончания предыдущего срока. При положительном результате следующий интервал отсчитывают от прежней даты окончания.",
    "article": "RD 920/2017, ст. 6.5",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12841#a6",
    "effective": "2018-05-20"
  },
  {
    "id": "itv-light-recheck",
    "subtopic": "Лёгкий дефект",
    "es": "El informe de ITV es favorable y solo anota un defecto leve. ¿Qué debe hacer el titular respecto a ese defecto?",
    "ru": "В отчёте ITV результат положительный, отмечен только лёгкий дефект. Что должен сделать владелец?",
    "options": [
      "Repararlo en un máximo de dos meses, sin otra inspección solo por ese defecto",
      "Esperar a la próxima ITV para decidir si lo repara",
      "Volver a la estación antes de poder circular"
    ],
    "optionsRu": [
      "Устранить его максимум за два месяца; отдельный осмотр только из-за него не нужен",
      "Дождаться следующей ITV и тогда решить, устранять ли его",
      "Вернуться на станцию до любой дальнейшей поездки"
    ],
    "answer": 0,
    "explanation": "При единственном лёгком дефекте ремонт обязателен в пределах двух месяцев. В такой ситуации повторное предъявление для подтверждения ремонта не требуется.",
    "article": "RD 920/2017, ст. 11.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12841#a1-3",
    "effective": "2018-05-20"
  },
  {
    "id": "itv-unfavourable-workshop",
    "subtopic": "Серьёзный дефект",
    "es": "Tras una ITV desfavorable por un defecto grave, quiere seguir usando el turismo para ir al trabajo hasta la cita del taller. ¿Está permitido ese uso?",
    "ru": "После неблагоприятного результата ITV из-за серьёзного дефекта вы хотите ездить на машине на работу до назначенного ремонта. Разрешены ли такие поездки?",
    "options": [
      "Sí, durante el plazo concedido para reparar",
      "No, los desplazamientos permitidos no incluyen ir al trabajo",
      "Sí, si evita las autopistas"
    ],
    "optionsRu": [
      "Да, в течение срока, отведённого на ремонт",
      "Нет, поездки на работу не входят в разрешённые перемещения",
      "Да, если избегать автомагистралей"
    ],
    "answer": 1,
    "explanation": "При результате desfavorable обычная эксплуатация запрещена. Исключения охватывают перемещение в мастерскую, при необходимости урегулирование технического статуса машины и возвращение на ITV.",
    "article": "RD 920/2017, ст. 11.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12841#a1-3",
    "effective": "2018-05-20"
  },
  {
    "id": "itv-negative-transport",
    "subtopic": "Очень серьёзный дефект",
    "es": "El resultado de la ITV es negativo por un defecto muy grave. El taller está a dos calles de la estación. ¿Cómo puede llevar allí el turismo?",
    "ru": "Из-за очень серьёзного дефекта ITV дала отрицательный результат (negativo). Мастерская в двух кварталах от станции. Как можно доставить туда машину?",
    "options": [
      "Por medios ajenos al propio turismo, por ejemplo sobre una grúa",
      "Conduciéndola detrás de un vehículo de asistencia",
      "Conduciéndola despacio y sin pasajeros"
    ],
    "optionsRu": [
      "Внешним средством, например на платформе эвакуатора",
      "Своим ходом следом за машиной помощи",
      "Своим ходом медленно и без пассажиров"
    ],
    "answer": 0,
    "explanation": "При результате negativo машина не может уехать со станции своим ходом даже непосредственно на ремонт.",
    "article": "RD 920/2017, ст. 11.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12841#a1-3",
    "effective": "2018-05-20"
  },
  {
    "id": "itv-second-station",
    "subtopic": "Выбор станции повторного осмотра",
    "es": "Ha subsanado en plazo los defectos de una ITV desfavorable y tiene el informe. ¿Está obligado a realizar la segunda inspección en la estación que emitió el informe?",
    "ru": "Недостатки после неблагоприятной ITV устранены в срок, отчёт у вас. Обязательно ли ехать на повторный осмотр на станцию, выдавшую отчёт?",
    "options": [
      "Solo puede cambiar si también cambia de propietario",
      "Sí, aunque otra estación pueda hacer esa inspección",
      "No, puede elegir otra estación ITV autorizada"
    ],
    "optionsRu": [
      "Сменить станцию можно только при смене владельца",
      "Да, даже если другая станция может провести этот осмотр",
      "Нет, можно выбрать другую уполномоченную станцию ITV"
    ],
    "answer": 2,
    "explanation": "Свобода выбора станции распространяется и на последующие осмотры после устранения дефектов.",
    "article": "RD 920/2017, ст. 11.8",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12841#a1-3",
    "effective": "2018-05-20"
  },
  {
    "id": "doc-provisional-circulation",
    "subtopic": "Временное разрешение автомобиля",
    "es": "Todavía no tiene el permiso de circulación definitivo del coche. La Jefatura de Tráfico le ha expedido una autorización provisional válida que lo sustituye. ¿Qué efecto tiene durante su vigencia?",
    "ru": "Постоянного разрешения на движение автомобиля ещё нет. Вместо него управление Tráfico выдало действительное временное разрешение. Какова его сила до окончания срока?",
    "options": [
      "Solo acredita el pago de una tasa",
      "Surte los mismos efectos que el permiso de circulación",
      "Sustituye al permiso personal de conducción"
    ],
    "optionsRu": [
      "Оно подтверждает только уплату сбора",
      "Оно имеет ту же силу, что и разрешение на движение автомобиля",
      "Оно заменяет личное водительское удостоверение"
    ],
    "answer": 1,
    "explanation": "Временное разрешение, выданное Jefatura de Tráfico взамен permiso de circulación, действует как этот документ автомобиля.",
    "article": "RGV, ст. 26.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a26",
    "effective": "1999-07-26"
  },
  {
    "id": "doc-light-trailer-card",
    "subtopic": "Техническая карта лёгкого прицепа",
    "es": "Engancha un remolque de 600 kg de MMA a un turismo. En la documentación del turismo consta el acoplamiento compatible. Además de los documentos del turismo, ¿qué documento técnico debe llevar del remolque?",
    "ru": "Вы присоединили к легковой машине прицеп с MMA 600 кг. Совместимое сцепное устройство указано в документах тягача. Какой технический документ прицепа нужно иметь помимо документов машины?",
    "options": [
      "La tarjeta de inspección técnica del remolque",
      "Un permiso de conducción separado para el remolque",
      "La factura de las ruedas"
    ],
    "optionsRu": [
      "Техническую карту прицепа (tarjeta ITV)",
      "Отдельное водительское удостоверение на прицеп",
      "Счёт за покупку шин"
    ],
    "answer": 0,
    "explanation": "При MMA прицепа до 750 кг включительно водитель также должен иметь техническую карту самого прицепа.",
    "article": "RGV, ст. 26.1.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a26",
    "effective": "1999-07-26"
  },
  {
    "id": "doc-heavy-trailer-register",
    "subtopic": "Регистрация прицепа",
    "es": "Para el uso ordinario en vías públicas españolas compra un remolque nuevo con MMA de 900 kg. No se trata de una autorización temporal. ¿Debe matricular el propio remolque antes de ponerlo en circulación?",
    "ru": "Для обычной эксплуатации на дорогах Испании вы приобрели новый прицеп с MMA 900 кг. Временное разрешение не рассматривается. Нужно ли зарегистрировать сам прицеп до выезда?",
    "options": [
      "Solo si la carga real del primer viaje supera los 750 kg",
      "No, basta con registrar el turismo que lo arrastra",
      "Sí, su MMA supera los 750 kg"
    ],
    "optionsRu": [
      "Только если сам груз в первой поездке тяжелее 750 кг",
      "Нет, достаточно регистрации легкового тягача",
      "Да, его MMA превышает 750 кг"
    ],
    "answer": 2,
    "explanation": "Прицеп с MMA свыше 750 кг подлежит регистрации и получает присвоенный ему регистрационный знак. Масса груза в конкретной поездке порог не определяет.",
    "article": "RGV, ст. 25.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a25",
    "effective": "2021-01-02"
  },
  {
    "id": "sale-seller-notice",
    "subtopic": "Уведомление продавца",
    "es": "Una particular vende directamente a otro particular un turismo matriculado en España. ¿Qué plazo fija el reglamento para que la vendedora notifique la transmisión a Tráfico?",
    "ru": "Частное лицо продаёт другому частному лицу машину, зарегистрированную в Испании. Какой срок установлен продавцу для уведомления Tráfico о передаче машины?",
    "options": [
      "Treinta días desde la siguiente ITV",
      "Hasta el final del año de la venta",
      "Diez días desde la transmisión"
    ],
    "optionsRu": [
      "Тридцать дней после следующей ITV",
      "До конца года продажи",
      "Десять дней с момента передачи"
    ],
    "answer": 2,
    "explanation": "Для продавца регламент устанавливает десять дней с момента передачи. Эта обязанность отличается от заявления покупателя о смене владельца.",
    "article": "RGV, ст. 32.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a32",
    "effective": "1999-07-26"
  },
  {
    "id": "sale-buyer-transfer",
    "subtopic": "Оформление на покупателя",
    "es": "Compra a un particular un turismo ya matriculado en España. El vendedor ha notificado la venta. ¿De qué plazo dispone usted para solicitar la renovación del permiso de circulación a su nombre?",
    "ru": "Вы купили у частного лица уже зарегистрированный в Испании автомобиль. Продавец уведомил о продаже. В какой срок вам нужно подать заявление на переоформление разрешения на движение на своё имя?",
    "options": [
      "Treinta días desde la adquisición",
      "Hasta que venza el seguro anterior",
      "Diez días desde la entrega de las llaves"
    ],
    "optionsRu": [
      "Тридцать дней с момента приобретения",
      "До окончания прежней страховки",
      "Десять дней после передачи ключей"
    ],
    "answer": 0,
    "explanation": "Покупателю отведены тридцать дней с момента приобретения. Уведомление продавца не заменяет заявление покупателя.",
    "article": "RGV, ст. 32.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a32",
    "effective": "1999-07-26"
  },
  {
    "id": "insurance-interested-policyholder",
    "subtopic": "Владелец и страхователь",
    "es": "Un turismo tiene su estacionamiento habitual en España. Otra persona con interés en asegurarlo contrata y mantiene en vigor el seguro obligatorio de ese coche, indicando en qué concepto lo hace. ¿Debe el propietario contratar además una segunda póliza obligatoria?",
    "ru": "Автомобиль обычно базируется в Испании. Заинтересованное в страховании лицо оформило и поддерживает действующим обязательный полис этой машины, указав, в каком качестве действует. Обязан ли собственник оформить ещё один обязательный полис?",
    "options": [
      "Sí, siempre se exigen dos pólizas si el tomador no es el dueño",
      "No, esa contratación puede cumplir la obligación",
      "Sí, salvo si el vehículo es nuevo"
    ],
    "optionsRu": [
      "Да, если страхователь не собственник, всегда требуются два полиса",
      "Нет, таким договором обязанность может быть выполнена",
      "Да, кроме случая с новой машиной"
    ],
    "answer": 1,
    "explanation": "Обязательное страхование должно действовать для данного автомобиля. Закон освобождает собственника от отдельного заключения договора, если его оформило заинтересованное лицо с указанием своего статуса.",
    "article": "RDL 8/2004, ст. 2.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a2",
    "effective": "2025-07-26"
  },
  {
    "id": "insurance-driver-injury",
    "subtopic": "Предел обязательного покрытия",
    "es": "La conductora causa un accidente y sufre lesiones. El turismo solo tiene la cobertura obligatoria de responsabilidad civil. ¿Cubre esa garantía sus propias lesiones como conductora causante?",
    "ru": "Водительница стала виновницей ДТП и получила травму. У машины только обязательное страхование гражданской ответственности. Покрывает ли оно её собственную травму как водителя, причинившего аварию?",
    "options": [
      "No, esas lesiones quedan fuera de la cobertura obligatoria",
      "Sí, siempre que sea propietaria del coche",
      "Sí, si no llevaba pasajeros"
    ],
    "optionsRu": [
      "Нет, такая травма исключена из обязательного покрытия",
      "Да, если машина принадлежит ей",
      "Да, если в машине не было пассажиров"
    ],
    "answer": 0,
    "explanation": "Обязательная гражданская ответственность не покрывает травму водителя автомобиля, причинившего ДТП. Добровольное страхование водителя — отдельное покрытие.",
    "article": "RDL 8/2004, ст. 5.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a5",
    "effective": "2007-08-11"
  }
].map(question => ({
  ...question, chapter:2, level:'базовая', reviewed:'2026-12-10', revision:'0.18.0',
  status:'published', reference:'https://www.todotest.com/tests/temesdin.asp'
}));
