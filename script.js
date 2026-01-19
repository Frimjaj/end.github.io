// Реалистичные тесты с большим количеством вопросов
const testsData = [
    {
        id: '1',
        title: 'Уровень стресса',
        description: 'Иногда мы будто без причины становимся нетерпеливыми и раздражительными, начинаем суетиться и волноваться, или наоборот — впадаем в апатию, сил становится мало, желания куда-то исчезают… Скорее всего дело в стрессе. Но бывает стресс, вызванный внешними обстоятельствами, а бывает внутренний — который слабо осознается, и все ресурсы уходят на то, чтобы его вытеснить.<br><br>Пройдите тест до конца, чтобы узнать, какие стресс-факторы сейчас влияют на вас больше всего, и можно ли снизить их влияние самостоятельно.',
        image: 'https://i.pinimg.com/1200x/db/ed/4d/dbed4d9df497c96bc8b5a0d9b9649697.jpg',
        progress: 0,
        category: 'Стресс',
        color: '#B68275',
        questions: [
            {
                id: 1,
                text: 'Как часто в последнее время вы чувствуете напряжение или нервозность?',
                options: [
                    { id: 1, text: 'Почти никогда', points: 1 },
                    { id: 2, text: 'Иногда, но это быстро проходит', points: 2 },
                    { id: 3, text: 'Довольно часто', points: 3 },
                    { id: 4, text: 'Постоянно, это стало моим обычным состоянием', points: 4 }
                ]
            },
            {
                id: 2,
                text: 'Как вы оцениваете качество своего сна за последнюю неделю?',
                options: [
                    { id: 1, text: 'Сплю отлично, просыпаюсь отдохнувшим', points: 1 },
                    { id: 2, text: 'В основном хорошо, но иногда просыпаюсь', points: 2 },
                    { id: 3, text: 'Часто трудно заснуть или просыпаюсь ночью', points: 3 },
                    { id: 4, text: 'Практически не высыпаюсь, чувствую усталость с утра', points: 4 }
                ]
            },
            {
                id: 3,
                text: 'Как часто у вас возникают проблемы с концентрацией внимания?',
                options: [
                    { id: 1, text: 'Очень редко, могу долго концентрироваться', points: 1 },
                    { id: 2, text: 'Иногда отвлекаюсь, но быстро возвращаюсь к делу', points: 2 },
                    { id: 3, text: 'Часто ловлю себя на том, что не могу сосредоточиться', points: 3 },
                    { id: 4, text: 'Практически не могу сосредоточиться на задачах', points: 4 }
                ]
            },
            {
                id: 4,
                text: 'Как часто вы испытываете раздражительность или вспышки гнева?',
                options: [
                    { id: 1, text: 'Очень редко', points: 1 },
                    { id: 2, text: 'Иногда, но могу это контролировать', points: 2 },
                    { id: 3, text: 'Довольно часто, сложно сдерживаться', points: 3 },
                    { id: 4, text: 'Почти постоянно, раздражают даже мелочи', points: 4 }
                ]
            },
            {
                id: 5,
                text: 'Как часто у вас возникают физические симптомы (головная боль, напряжение в мышцах, проблемы с желудком)?',
                options: [
                    { id: 1, text: 'Практически никогда', points: 1 },
                    { id: 2, text: 'Изредка, обычно после напряженного дня', points: 2 },
                    { id: 3, text: 'Довольно часто, несколько раз в неделю', points: 3 },
                    { id: 4, text: 'Постоянно, эти симптомы стали привычными', points: 4 }
                ]
            },
            {
                id: 6,
                text: 'Насколько часто вы используете успокоительные средства (лекарства, алкоголь и т.д.) для снятия напряжения?',
                options: [
                    { id: 1, text: 'Никогда не использую', points: 1 },
                    { id: 2, text: 'Очень редко, в исключительных случаях', points: 2 },
                    { id: 3, text: 'Иногда, когда чувствую сильное напряжение', points: 3 },
                    { id: 4, text: 'Довольно часто, чтобы расслабиться', points: 4 }
                ]
            },
            {
                id: 7,
                text: 'Как часто вы чувствуете себя перегруженным обязанностями?',
                options: [
                    { id: 1, text: 'Редко, обычно справляюсь со всеми делами', points: 1 },
                    { id: 2, text: 'Иногда, когда дел особенно много', points: 2 },
                    { id: 3, text: 'Часто, постоянно ощущаю давление обязанностей', points: 3 },
                    { id: 4, text: 'Постоянно, чувствую, что не справляюсь', points: 4 }
                ]
            },
            {
                id: 8,
                text: 'Как вы обычно реагируете на неожиданные изменения или проблемы?',
                options: [
                    { id: 1, text: 'Спокойно, ищу решение', points: 1 },
                    { id: 2, text: 'Немного волнуюсь, но быстро беру себя в руки', points: 2 },
                    { id: 3, text: 'Сильно переживаю, долго не могу успокоиться', points: 3 },
                    { id: 4, text: 'Впадаю в панику, чувствую себя беспомощным', points: 4 }
                ]
            }
        ]
    },
    {
        id: '2',
        title: 'Эмоциональный интеллект',
        description: 'Оцените способность понимать, выражать и управлять своими эмоциями, а также распознавать эмоции других людей. Это ключевой навык для построения гармоничных отношений.',
        image: 'https://i.pinimg.com/736x/13/e6/c5/13e6c5dac188e83e2910b19075ec4240.jpg',
        progress: 0,
        category: 'Эмоции',
        color: '#9CABA6',
        questions: [
            {
                id: 1,
                text: 'Насколько легко вы можете определить, какие эмоции испытываете в данный момент?',
                options: [
                    { id: 1, text: 'Всегда точно знаю, что чувствую', points: 1 },
                    { id: 2, text: 'Обычно понимаю, но иногда сложно определить', points: 2 },
                    { id: 3, text: 'Часто затрудняюсь понять свои чувства', points: 3 },
                    { id: 4, text: 'Редко осознаю, что именно чувствую', points: 4 }
                ]
            },
            {
                id: 2,
                text: 'Как часто вы можете распознать эмоции другого человека по его поведению?',
                options: [
                    { id: 1, text: 'Почти всегда точно определяю', points: 1 },
                    { id: 2, text: 'Часто понимаю, но не всегда уверен', points: 2 },
                    { id: 3, text: 'Иногда понимаю, но часто ошибаюсь', points: 3 },
                    { id: 4, text: 'Редко понимаю чувства других', points: 4 }
                ]
            },
            {
                id: 3,
                text: 'Насколько хорошо вы контролируете выражение своих эмоций в стрессовых ситуациях?',
                options: [
                    { id: 1, text: 'Отлично контролирую, даже под давлением', points: 1 },
                    { id: 2, text: 'Обычно контролирую, но иногда эмоции берут верх', points: 2 },
                    { id: 3, text: 'Часто не могу сдержаться', points: 3 },
                    { id: 4, text: 'Практически не контролирую эмоции', points: 4 }
                ]
            },
            {
                id: 4,
                text: 'Как часто вы используете понимание эмоций для разрешения конфликтов?',
                options: [
                    { id: 1, text: 'Всегда учитываю эмоции всех сторон', points: 1 },
                    { id: 2, text: 'Часто пытаюсь понять чувства других', points: 2 },
                    { id: 3, text: 'Иногда забываю учитывать эмоциональную сторону', points: 3 },
                    { id: 4, text: 'Редко думаю об эмоциях в конфликтах', points: 4 }
                ]
            },
            {
                id: 5,
                text: 'Насколько легко вы можете выразить словами то, что чувствуете?',
                options: [
                    { id: 1, text: 'Очень легко, всегда нахожу точные слова', points: 1 },
                    { id: 2, text: 'Обычно могу описать свои чувства', points: 2 },
                    { id: 3, text: 'Часто затрудняюсь подобрать слова', points: 3 },
                    { id: 4, text: 'Очень сложно выразить чувства словами', points: 4 }
                ]
            },
            {
                id: 6,
                text: 'Как часто вы испытываете эмпатию к другим людям?',
                options: [
                    { id: 1, text: 'Почти всегда чувствую, что переживают другие', points: 1 },
                    { id: 2, text: 'Часто сопереживаю, но не всегда', points: 2 },
                    { id: 3, text: 'Иногда чувствую эмпатию', points: 3 },
                    { id: 4, text: 'Редко испытываю сопереживание', points: 4 }
                ]
            },
            {
                id: 7,
                text: 'Насколько хорошо вы понимаете, как ваши эмоции влияют на ваши решения?',
                options: [
                    { id: 1, text: 'Отлично понимаю это влияние', points: 1 },
                    { id: 2, text: 'Обычно осознаю, но иногда не замечаю', points: 2 },
                    { id: 3, text: 'Часто не задумываюсь об этом', points: 3 },
                    { id: 4, text: 'Практически не связываю эмоции и решения', points: 4 }
                ]
            }
        ]
    },
    {
        id: '3',
        title: 'Тревожность и беспокойство',
        description: 'Оцените уровень тревожности и беспокойства в вашей жизни. Тест поможет понять, насколько тревога влияет на ваше повседневное функционирование.',
        image: 'https://i.pinimg.com/1200x/89/b9/1c/89b91c0aafb0b10e4084d4d564165a7e.jpg',
        progress: 0,
        category: 'Тревога',
        color: '#90ABB2',
        questions: [
            {
                id: 1,
                text: 'Как часто вы беспокоитесь о вещах, которые могут произойти в будущем?',
                options: [
                    { id: 1, text: 'Почти никогда', points: 1 },
                    { id: 2, text: 'Иногда, но могу отвлечься', points: 2 },
                    { id: 3, text: 'Довольно часто, это мешает сосредоточиться', points: 3 },
                    { id: 4, text: 'Постоянно, это основное состояние', points: 4 }
                ]
            },
            {
                id: 2,
                text: 'Насколько часто у вас возникают приступы паники или сильного беспокойства без видимой причины?',
                options: [
                    { id: 1, text: 'Никогда', points: 1 },
                    { id: 2, text: 'Очень редко', points: 2 },
                    { id: 3, text: 'Иногда', points: 3 },
                    { id: 4, text: 'Часто или регулярно', points: 4 }
                ]
            },
            {
                id: 3,
                text: 'Как тревога влияет на вашу повседневную деятельность?',
                options: [
                    { id: 1, text: 'Практически не влияет', points: 1 },
                    { id: 2, text: 'Иногда мешает, но в целом справляюсь', points: 2 },
                    { id: 3, text: 'Значительно ограничивает активность', points: 3 },
                    { id: 4, text: 'Сильно мешает нормальной жизни', points: 4 }
                ]
            },
            {
                id: 4,
                text: 'Насколько часто вы избегаете ситуаций из-за тревоги?',
                options: [
                    { id: 1, text: 'Практически никогда не избегаю', points: 1 },
                    { id: 2, text: 'Иногда избегаю, если тревога сильная', points: 2 },
                    { id: 3, text: 'Часто избегаю потенциально тревожных ситуаций', points: 3 },
                    { id: 4, text: 'Постоянно избегаю многих ситуаций', points: 4 }
                ]
            },
            {
                id: 5,
                text: 'Как часто у вас возникают проблемы со сном из-за беспокойства?',
                options: [
                    { id: 1, text: 'Почти никогда', points: 1 },
                    { id: 2, text: 'Иногда, в периоды стресса', points: 2 },
                    { id: 3, text: 'Довольно часто', points: 3 },
                    { id: 4, text: 'Почти каждую ночь', points: 4 }
                ]
            },
            {
                id: 6,
                text: 'Насколько часто физические симптомы тревоги (учащенное сердцебиение, потливость, дрожь) мешают вам?',
                options: [
                    { id: 1, text: 'Практически никогда', points: 1 },
                    { id: 2, text: 'Редко', points: 2 },
                    { id: 3, text: 'Иногда', points: 3 },
                    { id: 4, text: 'Часто или постоянно', points: 4 }
                ]
            },
            {
                id: 7,
                text: 'Как часто вы чувствуете необъяснимое предчувствие беды или опасности?',
                options: [
                    { id: 1, text: 'Очень редко или никогда', points: 1 },
                    { id: 2, text: 'Иногда', points: 2 },
                    { id: 3, text: 'Довременно часто', points: 3 },
                    { id: 4, text: 'Постоянно', points: 4 }
                ]
            }
        ]
    },
    {
        id: '4',
        title: 'Признаки депрессии',
        description: 'Оцените наличие симптомов депрессии. Тест не является диагностическим инструментом, но может помочь понять, нужна ли профессиональная поддержка.',
        image: 'https://i.pinimg.com/1200x/04/44/25/0444252f4dd027b8ce5b7deeef71a253.jpg',
        progress: 0,
        category: 'Депрессия',
        color: '#647066',
        questions: [
            {
                id: 1,
                text: 'Как часто в последние 2 недели вы чувствовали подавленность, грусть или безнадежность?',
                options: [
                    { id: 1, text: 'Практически никогда', points: 1 },
                    { id: 2, text: 'Несколько дней', points: 2 },
                    { id: 3, text: 'Более половины дней', points: 3 },
                    { id: 4, text: 'Почти каждый день', points: 4 }
                ]
            },
            {
                id: 2,
                text: 'Насколько снизился ваш интерес или удовольствие от занятий, которые раньше нравились?',
                options: [
                    { id: 1, text: 'Практически не снизился', points: 1 },
                    { id: 2, text: 'Немного снизился', points: 2 },
                    { id: 3, text: 'Значительно снизился', points: 3 },
                    { id: 4, text: 'Практически полностью исчез', points: 4 }
                ]
            },
            {
                id: 3,
                text: 'Как изменился ваш аппетит за последнее время?',
                options: [
                    { id: 1, text: 'Остался прежним', points: 1 },
                    { id: 2, text: 'Немного снизился или повысился', points: 2 },
                    { id: 3, text: 'Значительно снизился или повысился', points: 3 },
                    { id: 4, text: 'Практически не ем или переедаю постоянно', points: 4 }
                ]
            },
            {
                id: 4,
                text: 'Как вы оцениваете качество своего сна в последнее время?',
                options: [
                    { id: 1, text: 'Сплю нормально', points: 1 },
                    { id: 2, text: 'Немного хуже, чем обычно', points: 2 },
                    { id: 3, text: 'Значительно хуже, часто просыпаюсь или сплю слишком много', points: 3 },
                    { id: 4, text: 'Очень плохо сплю или сплю почти весь день', points: 4 }
                ]
            },
            {
                id: 5,
                text: 'Насколько часто вы чувствуете усталость или недостаток энергии?',
                options: [
                    { id: 1, text: 'Практически никогда', points: 1 },
                    { id: 2, text: 'Несколько дней', points: 2 },
                    { id: 3, text: 'Более половины дней', points: 3 },
                    { id: 4, text: 'Почти каждый день', points: 4 }
                ]
            },
            {
                id: 6,
                text: 'Как часто вы чувствуете себя никчемным или испытываете чрезмерное чувство вины?',
                options: [
                    { id: 1, text: 'Практически никогда', points: 1 },
                    { id: 2, text: 'Иногда', points: 2 },
                    { id: 3, text: 'Часто', points: 3 },
                    { id: 4, text: 'Почти постоянно', points: 4 }
                ]
            },
            {
                id: 7,
                text: 'Насколько часто у вас возникают трудности с концентрацией внимания или принятием решений?',
                options: [
                    { id: 1, text: 'Практически никогда', points: 1 },
                    { id: 2, text: 'Иногда', points: 2 },
                    { id: 3, text: 'Часто', points: 3 },
                    { id: 4, text: 'Почти постоянно', points: 4 }
                ]
            },
            {
                id: 8,
                text: 'Как часто у вас возникают мысли о смерти или самоповреждении?',
                options: [
                    { id: 1, text: 'Никогда', points: 1 },
                    { id: 2, text: 'Редко, быстро проходят', points: 2 },
                    { id: 3, text: 'Иногда, вызывают беспокойство', points: 3 },
                    { id: 4, text: 'Часто или постоянно', points: 4 }
                ]
            }
        ]
    }
];

// База данных для рекомендаций
const recommendationsData = [
    {
        icon: 'fas fa-spa',
        text: 'Практикуйте 10-минутную медитацию перед сном'
    },
    {
        icon: 'fas fa-pen',
        text: 'Запишите 3 вещи, за которые вы благодарны сегодня'
    },
    {
        icon: 'fas fa-walking',
        text: 'Совершите 20-минутную прогулку на свежем воздухе'
    },
    {
        icon: 'fas fa-book',
        text: 'Почитайте книгу на интересующую вас тему'
    },
    {
        icon: 'fas fa-music',
        text: 'Послушайте спокойную музыку или звуки природы'
    },
    {
        icon: 'fas fa-utensils',
        text: 'Приготовьте здоровый и вкусный ужин'
    },
    {
        icon: 'fas fa-bed',
        text: 'Ложитесь спать на 30 минут раньше обычного'
    },
    {
        icon: 'fas fa-mobile-alt',
        text: 'Ограничьте использование соцсетей до 30 минут в день'
    },
    {
        icon: 'fas fa-glass-cheers',
        text: 'Выпейте стакан теплой воды с лимоном утром'
    },
    {
        icon: 'fas fa-heart',
        text: 'Сделайте что-то приятное для себя сегодня'
    },
    {
        icon: 'fas fa-users',
        text: 'Позвоните близкому человеку и поговорите по душам'
    },
    {
        icon: 'fas fa-seedling',
        text: 'Уделите время уходу за комнатными растениями'
    },
    {
        icon: 'fas fa-paint-brush',
        text: 'Попробуйте арт-терапию: рисуйте, не думая о результате'
    },
    {
        icon: 'fas fa-stopwatch',
        text: 'Практикуйте технику глубокого дыхания 5 минут'
    },
    {
        icon: 'fas fa-cloud',
        text: 'Просто посмотрите на небо и облака 10 минут'
    }
];

// База данных для эмоций
const emotionsBaseData = [
    {
        emotion: 'Напряжение',
        color: '#B68275',
        icon: '⚡',
        descriptions: [
            'Уровень напряжения повышен, возможно из-за рабочих задач или личных обязательств.',
            'Чувствуется легкое напряжение, которое можно снять небольшим отдыхом.',
            'Напряжение минимально, вы чувствуете себя расслабленно.',
            'Вы находитесь в состоянии спокойствия и равновесия.'
        ],
        advices: [
            'Попробуйте технику "5-4-3-2-1": назовите 5 вещей, которые видите, 4 - которые ощущаете, 3 - которые слышите, 2 - которые нюхаете, 1 - которую пробуете.',
            'Сделайте несколько простых упражнений на растяжку.',
            'Выпейте травяной чай и посидите в тишине 10 минут.',
            'Продолжайте практиковать техники релаксации.'
        ]
    },
    {
        emotion: 'Тревога',
        color: '#9CABA6',
        icon: '🌀',
        descriptions: [
            'Уровень тревожности повышен. Может быть связан с неопределенностью в некоторых сферах жизни.',
            'Легкая тревожность, которая не мешает повседневной деятельности.',
            'Тревожность в пределах нормы, вы справляетесь с волнением.',
            'Вы чувствуете себя уверенно и спокойно.'
        ],
        advices: [
            'Практикуйте "ограничение времени для беспокойства": выделите 15 минут в день только для размышлений о тревожащих вещах.',
            'Запишите свои тревоги на бумаге, затем разорвите лист.',
            'Сосредоточьтесь на настоящем моменте, практикуя осознанность.',
            'Продолжайте практиковать техники саморегуляции.'
        ]
    },
    {
        emotion: 'Энергия',
        color: '#90ABB2',
        icon: '🚀',
        descriptions: [
            'Высокий уровень энергии и мотивации. Отличное время для реализации планов.',
            'Хороший уровень энергии, вы чувствуете себя бодро.',
            'Энергии достаточно для повседневных задач.',
            'Вам нужно немного отдохнуть и восстановить силы.'
        ],
        advices: [
            'Используйте этот период для важных задач. Разбейте большие цели на маленькие шаги.',
            'Составьте план на день и придерживайтесь его.',
            'Чередуйте периоды активности с короткими перерывами.',
            'Уделите время отдыху и восстановлению сил.'
        ]
    },
    {
        emotion: 'Сон',
        color: '#647066',
        icon: '😴',
        descriptions: [
            'Качество сна могло бы быть лучше. Возможно, стоит обратить внимание на режим и условия сна.',
            'Сон в целом хороший, но есть возможности для улучшения.',
            'Вы хорошо высыпаетесь и чувствуете себя отдохнувшим.',
            'Отличное качество сна, вы просыпаетесь бодрым.'
        ],
        advices: [
            'Создайте ритуал перед сном: за час до сна отключите гаджеты, примите теплую ванну, почитайте книгу.',
            'Ложитесь спать в одно и то же время каждый день.',
            'Проветривайте комнату перед сном.',
            'Продолжайте поддерживать здоровый режим сна.'
        ]
    },
    {
        emotion: 'Фокус',
        color: '#9CABA6',
        icon: '🎯',
        descriptions: [
            'Хорошая способность к концентрации. Вы можете эффективно работать над задачами.',
            'Фокус на среднем уровне, иногда отвлекаетесь.',
            'Вам сложно концентрироваться на задачах длительное время.',
            'Стоит поработать над улучшением концентрации внимания.'
        ],
        advices: [
            'Используйте технику Pomodoro: 25 минут работы, 5 минут отдыха. Это поможет сохранить фокус.',
            'Уберите отвлекающие факторы во время работы.',
            'Делайте короткие перерывы каждые 45-50 минут.',
            'Практикуйте упражнения на концентрацию внимания.'
        ]
    }
];

// Состояние приложения
let currentState = {
    isLoggedIn: false,
    currentTest: null,
    currentQuestion: 0,
    answers: {},
    testResults: [],
    emotions: [],
    activeFilter: 'all'
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    loadTests();
    loadEmotions();
    loadRecommendations();
    setupEventListeners();
    updateCompletedTestsCount();
});

// Инициализация приложения
function initApp() {
    // Восстановление состояния из localStorage
    const savedState = localStorage.getItem('psychoTestsState');
    if (savedState) {
        try {
            const parsed = JSON.parse(savedState);
            currentState = { ...currentState, ...parsed };
            
            // Восстановление прогресса тестов из сохраненных результатов
            if (currentState.testResults && currentState.testResults.length > 0) {
                testsData.forEach(test => {
                    const result = currentState.testResults.find(r => r.testId === test.id);
                    if (result) {
                        test.progress = result.progress;
                    }
                });
            }
        } catch (e) {
            console.warn('Не удалось восстановить состояние:', e);
        }
    }
    
    // Если эмоции не загружены, генерируем новые
    if (!currentState.emotions || currentState.emotions.length === 0) {
        generateNewEmotions();
    }
    
    // Обновление кнопки входа
    updateAuthButton();
}

// Генерация новых эмоций
function generateNewEmotions() {
    currentState.emotions = emotionsBaseData.map(emotion => {
        const level = Math.floor(Math.random() * 100) + 1;
        const descriptionIndex = Math.floor(level / 25);
        const adviceIndex = Math.floor(Math.random() * emotion.advices.length);
        
        return {
            id: generateId(),
            emotion: emotion.emotion,
            level: level,
            description: emotion.descriptions[Math.min(descriptionIndex, emotion.descriptions.length - 1)],
            advice: emotion.advices[adviceIndex],
            color: emotion.color,
            icon: emotion.icon
        };
    });
    
    saveState();
}

// Генерация ID
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Загрузка тестов
function loadTests() {
    const testsList = document.getElementById('testsList');
    if (!testsList) return;
    
    testsList.innerHTML = '';
    
    // Фильтрация тестов
    let filteredTests = testsData;
    if (currentState.activeFilter !== 'all') {
        filteredTests = testsData.filter(test => {
            if (currentState.activeFilter === 'stress') return test.category === 'Стресс';
            if (currentState.activeFilter === 'emotions') return test.category === 'Эмоции';
            if (currentState.activeFilter === 'anxiety') return test.category === 'Тревога';
            if (currentState.activeFilter === 'depression') return test.category === 'Депрессия';
            return true;
        });
    }
    
    if (filteredTests.length === 0) {
        testsList.innerHTML = `
            <div class="no-tests">
                <i class="fas fa-search"></i>
                <p>Тесты по выбранной категории не найдены</p>
                <button class="filter-btn active" onclick="setFilter('all')">Показать все тесты</button>
            </div>
        `;
        return;
    }
    
    filteredTests.forEach(test => {
        const testCard = createTestCard(test);
        testsList.appendChild(testCard);
    });
}

// Создание карточки теста
function createTestCard(test) {
    const card = document.createElement('div');
    card.className = 'test-card';
    card.dataset.testId = test.id;
    card.dataset.category = test.category.toLowerCase();
    
    card.innerHTML = `
        <img src="${test.image}" 
             alt="${test.title}" 
             class="test-image"
             onerror="this.src='https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'">
        
        <div class="test-content">
            <div class="test-header">
                <h3 class="test-title">${test.title}</h3>
                <span class="test-category" style="background: ${test.color}20; color: ${test.color}">${test.category}</span>
            </div>
            
            <p class="test-description">${test.description}</p>
            
            <div class="test-meta">
                <div class="meta-item">
                    <i class="fas fa-question-circle"></i>
                    <span>${test.questions.length} вопросов</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${Math.ceil(test.questions.length * 0.5)} мин</span>
                </div>
            </div>
            
            <div class="progress-container">
                <div class="progress-label">
                    <span>Прогресс</span>
                    <span>${test.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" 
                         style="width: ${test.progress}%; background: ${test.color}">
                    </div>
                </div>
            </div>
            
            <div class="test-footer">
                <button class="test-button" data-test-id="${test.id}">
                    ${test.progress === 0 ? 'Начать тест' : 
                      test.progress === 100 ? 'Пройти снова' : 'Продолжить'}
                </button>
                <div class="test-completed">
                    <i class="fas fa-user-check"></i>
                    <span>${Math.floor(Math.random() * 5000) + 1000} прошли</span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Загрузка эмоций
function loadEmotions() {
    const emotionsList = document.getElementById('emotionsList');
    if (!emotionsList) return;
    
    emotionsList.innerHTML = '';
    
    currentState.emotions.forEach(emotion => {
        const emotionCard = createEmotionCard(emotion);
        emotionsList.appendChild(emotionCard);
    });
}

// Создание карточки эмоции
function createEmotionCard(emotion) {
    const card = document.createElement('div');
    card.className = 'emotion-card';
    
    card.innerHTML = `
        <div class="emotion-header">
            <div class="emotion-title">
                <span class="emotion-icon">${emotion.icon}</span>
                <h3 class="emotion-name">${emotion.emotion}</h3>
            </div>
            <div class="emotion-level">
                <span class="emotion-level-value" style="color: ${emotion.color}">
                    ${emotion.level}%
                </span>
            </div>
        </div>
        
        <p class="emotion-description">${emotion.description}</p>
        
        <div class="emotion-progress">
            <div class="progress-label">
                <span>Уровень</span>
                <span>${getEmotionLevelText(emotion.level)}</span>
            </div>
            <div class="emotion-progress-bar">
                <div class="emotion-progress-fill" 
                     style="width: ${emotion.level}%; background: ${emotion.color}">
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Загрузка рекомендаций
function loadRecommendations() {
    const recommendationsList = document.getElementById('recommendationsList');
    if (!recommendationsList) return;
    
    recommendationsList.innerHTML = '';
    
    // Получаем рекомендации из localStorage или генерируем новые
    let recommendations = JSON.parse(localStorage.getItem('recommendations')) || [];
    
    // Если рекомендаций нет или их меньше 3, генерируем новые
    if (recommendations.length < 3) {
        recommendations = generateNewRecommendations(3);
        localStorage.setItem('recommendations', JSON.stringify(recommendations));
    }
    
    recommendations.forEach((rec, index) => {
        const recommendationItem = document.createElement('div');
        recommendationItem.className = 'recommendation-item';
        recommendationItem.innerHTML = `
            <div class="recommendation-icon"><i class="${rec.icon}"></i></div>
            <div class="recommendation-text">${rec.text}</div>
        `;
        recommendationsList.appendChild(recommendationItem);
    });
}

// Генерация новых рекомендаций
function generateNewRecommendations(count = 3) {
    const shuffled = [...recommendationsData].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Обновление количества пройденных тестов
function updateCompletedTestsCount() {
    const completedTestsElement = document.getElementById('completedTests');
    if (completedTestsElement) {
        const completedCount = testsData.filter(test => test.progress === 100).length;
        completedTestsElement.textContent = completedCount;
    }
}

// Получить текстовое описание уровня эмоции
function getEmotionLevelText(level) {
    if (level < 30) return 'Низкий';
    if (level < 50) return 'Умеренный';
    if (level < 70) return 'Средний';
    if (level < 90) return 'Высокий';
    return 'Очень высокий';
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Кнопка входа
    const authBtn = document.getElementById('authBtn');
    if (authBtn) {
        authBtn.addEventListener('click', handleAuth);
    }
    
    // Закрытие модальных окон
    const closeModal = document.getElementById('closeModal');
    if (closeModal) {
        closeModal.addEventListener('click', closeTestModal);
    }
    
    const closeResultModal = document.getElementById('closeResultModal');
    if (closeResultModal) {
        closeResultModal.addEventListener('click', closeResultModalHandler);
    }
    
    const closeResetModal = document.getElementById('closeResetModal');
    if (closeResetModal) {
        closeResetModal.addEventListener('click', closeResetModalHandler);
    }
    
    const cancelReset = document.getElementById('cancelReset');
    if (cancelReset) {
        cancelReset.addEventListener('click', closeResetModalHandler);
    }
    
    // Кнопка сброса результатов
    const resetAllTests = document.getElementById('resetAllTests');
    if (resetAllTests) {
        resetAllTests.addEventListener('click', openResetModal);
    }
    
    const confirmReset = document.getElementById('confirmReset');
    if (confirmReset) {
        confirmReset.addEventListener('click', resetAllTestResults);
    }
    
    // Закрытие по клику на оверлей
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Закрытие по клавише Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeTestModal();
            closeResultModalHandler();
            closeResetModalHandler();
        }
    });
    
    // Фильтрация тестов
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            setFilter(filter);
        });
    });
}

// Открытие модального окна сброса
function openResetModal() {
    const resetModal = document.getElementById('resetModal');
    if (resetModal) {
        resetModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// Закрытие модального окна сброса
function closeResetModalHandler() {
    const resetModal = document.getElementById('resetModal');
    if (resetModal) {
        resetModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Сброс всех результатов тестов
function resetAllTestResults() {
    // Сброс прогресса всех тестов
    testsData.forEach(test => {
        test.progress = 0;
    });
    
    // Очистка результатов тестов
    currentState.testResults = [];
    
    // Очистка localStorage
    localStorage.removeItem('testResults');
    localStorage.removeItem('recommendations');
    
    // Генерация новых эмоций
    generateNewEmotions();
    
    // Генерация новых рекомендаций
    const newRecommendations = generateNewRecommendations(3);
    localStorage.setItem('recommendations', JSON.stringify(newRecommendations));
    
    // Сохранение состояния
    saveState();
    
    // Обновление UI
    loadTests();
    loadEmotions();
    loadRecommendations();
    updateCompletedTestsCount();
    
    // Закрытие модального окна
    closeResetModalHandler();
    
    // Показ уведомления
    showNotification('Все результаты тестов сброшены. Сгенерированы новые рекомендации и анализ состояния.', 'success');
}

// Установка фильтра
function setFilter(filter) {
    currentState.activeFilter = filter;
    
    // Обновление активной кнопки
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    
    // Обновление списка тестов
    loadTests();
}

// Обработка авторизации
function handleAuth() {
    currentState.isLoggedIn = !currentState.isLoggedIn;
    updateAuthButton();
    saveState();
    
    const message = currentState.isLoggedIn 
        ? 'Добро пожаловать! Теперь вы можете сохранять прогресс тестов.'
        : 'Вы вышли из системы. Прогресс сохранен локально.';
    
    showNotification(message, currentState.isLoggedIn ? 'success' : 'info');
}

// Обновление кнопки авторизации
function updateAuthButton() {
    const authBtn = document.getElementById('authBtn');
    const authText = document.getElementById('authText');
    
    if (authBtn && authText) {
        if (currentState.isLoggedIn) {
            authText.textContent = 'Профиль';
            authBtn.innerHTML = '<i class="fas fa-user-circle"></i><span>Профиль</span>';
            authBtn.classList.add('pulse');
        } else {
            authText.textContent = 'Войти';
            authBtn.innerHTML = '<i class="fas fa-user"></i><span>Войти</span>';
            authBtn.classList.remove('pulse');
        }
    }
}

// Обработка клика по тесту (делегирование)
document.addEventListener('click', (e) => {
    // Клик по кнопке теста
    if (e.target.classList.contains('test-button')) {
        const testId = e.target.dataset.testId;
        const test = testsData.find(t => t.id === testId);
        if (test) {
            openTestModal(test);
        }
    }
    
    // Клик по карточке теста
    if (e.target.closest('.test-card')) {
        const card = e.target.closest('.test-card');
        const testId = card.dataset.testId;
        const test = testsData.find(t => t.id === testId);
        if (test && !e.target.classList.contains('test-button')) {
            openTestModal(test);
        }
    }
    
    // Клик по кнопке начала теста
    if (e.target.classList.contains('start-button')) {
        const testId = e.target.dataset.testId;
        const test = testsData.find(t => t.id === testId);
        if (test) {
            startTest(test);
        }
    }
    
    // Клик по варианту ответа
    if (e.target.classList.contains('option-button')) {
        const optionId = parseInt(e.target.dataset.optionId);
        const questionId = parseInt(e.target.dataset.questionId);
        selectAnswer(questionId, optionId);
    }
    
    // Клик по кнопке следующего вопроса
    if (e.target.classList.contains('next-button')) {
        const testId = e.target.dataset.testId;
        nextQuestion(testId);
    }
    
    // Клик по кнопке предыдущего вопроса
    if (e.target.classList.contains('prev-button')) {
        const testId = e.target.dataset.testId;
        prevQuestion(testId);
    }
    
    // Клик по кнопке завершения теста
    if (e.target.classList.contains('finish-button')) {
        const testId = e.target.dataset.testId;
        finishTest(testId);
    }
});

// Открытие модального окна теста
function openTestModal(test) {
    currentState.currentTest = test;
    currentState.currentQuestion = 0;
    currentState.answers = {};
    
    const modal = document.getElementById('testModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    // Обновляем прогресс из localStorage
    const savedProgress = getTestProgress(test.id);
    const progress = savedProgress || test.progress;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <div class="modal-progress">
                <div class="progress-label">
                    <span>Прогресс теста</span>
                    <span>${progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" 
                         style="width: ${progress}%; background: ${test.color}">
                    </div>
                </div>
            </div>
        </div>
        
        <div class="modal-main">
            <div class="modal-text">
                <h2 class="modal-title">${test.title}</h2>
                <div class="modal-description">${test.description}</div>
                
                <div class="test-stats">
                    <p><strong>Количество вопросов:</strong> ${test.questions.length}</p>
                    <p><strong>Время прохождения:</strong> ${Math.ceil(test.questions.length * 0.5)} минут</p>
                    <p><strong>Категория:</strong> ${test.category}</p>
                </div>
            </div>
            
            <img src="${test.image}" 
                 alt="${test.title}" 
                 class="modal-image"
                 onerror="this.src='https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'">
        </div>
        
        <button class="start-button" data-test-id="${test.id}">
            ${progress === 0 ? 'Начать тест' : 'Продолжить тест'}
        </button>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Получить прогресс теста из localStorage
function getTestProgress(testId) {
    const savedResults = JSON.parse(localStorage.getItem('testResults')) || [];
    const testResult = savedResults.find(r => r.testId === testId);
    return testResult ? testResult.progress : 0;
}

// Закрытие модального окна теста
function closeTestModal() {
    const modal = document.getElementById('testModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Начало теста
function startTest(test) {
    currentState.currentTest = test;
    currentState.currentQuestion = 0;
    currentState.answers = {};
    
    showQuestion(test, 0);
}

// Показать вопрос
function showQuestion(test, questionIndex) {
    const modalBody = document.getElementById('modalBody');
    if (!modalBody) return;
    
    const question = test.questions[questionIndex];
    const selectedAnswer = currentState.answers[question.id];
    const progressPercentage = Math.round(((questionIndex) / test.questions.length) * 100);
    
    modalBody.innerHTML = `
        <div class="question-section">
            <div class="question-header">
                <h3 class="question-title">
                    Вопрос ${questionIndex + 1} из ${test.questions.length}
                </h3>
                <div class="question-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" 
                             style="width: ${progressPercentage}%; background: ${test.color}">
                        </div>
                    </div>
                </div>
            </div>
            
            <p class="question-text">${question.text}</p>
            
            <div class="options-list">
                ${question.options.map(option => `
                    <button class="option-button ${selectedAnswer === option.id ? 'selected' : ''}"
                            data-question-id="${question.id}"
                            data-option-id="${option.id}">
                        ${option.text}
                    </button>
                `).join('')}
            </div>
            
            <div class="navigation-buttons">
                <button class="nav-button prev-button" 
                        data-test-id="${test.id}"
                        ${questionIndex === 0 ? 'disabled' : ''}>
                    <i class="fas fa-arrow-left"></i> Назад
                </button>
                
                <button class="nav-button primary ${questionIndex === test.questions.length - 1 ? 'finish-button' : 'next-button'}"
                        data-test-id="${test.id}"
                        ${!selectedAnswer ? 'disabled' : ''}>
                    ${questionIndex === test.questions.length - 1 ? 
                        'Завершить тест <i class="fas fa-check"></i>' : 
                        'Далее <i class="fas fa-arrow-right"></i>'}
                </button>
            </div>
        </div>
    `;
}

// Выбор ответа
function selectAnswer(questionId, optionId) {
    currentState.answers[questionId] = optionId;
    
    // Обновляем UI выбранного ответа
    const buttons = document.querySelectorAll(`[data-question-id="${questionId}"]`);
    buttons.forEach(button => {
        button.classList.toggle('selected', button.dataset.optionId === optionId.toString());
    });
    
    // Активируем кнопку продолжения
    const nextButton = document.querySelector('.next-button, .finish-button');
    if (nextButton) {
        nextButton.disabled = false;
    }
}

// Следующий вопрос
function nextQuestion(testId) {
    const test = testsData.find(t => t.id === testId);
    if (!test) return;
    
    if (currentState.currentQuestion < test.questions.length - 1) {
        currentState.currentQuestion++;
        showQuestion(test, currentState.currentQuestion);
    }
}

// Предыдущий вопрос
function prevQuestion(testId) {
    const test = testsData.find(t => t.id === testId);
    if (!test) return;
    
    if (currentState.currentQuestion > 0) {
        currentState.currentQuestion--;
        showQuestion(test, currentState.currentQuestion);
    }
}

// Завершение теста
function finishTest(testId) {
    const test = testsData.find(t => t.id === testId);
    if (!test) return;
    
    // Расчет результатов
    let totalScore = 0;
    let maxScore = 0;
    
    test.questions.forEach(question => {
        maxScore += Math.max(...question.options.map(o => o.points));
        const selectedOptionId = currentState.answers[question.id];
        if (selectedOptionId) {
            const selectedOption = question.options.find(o => o.id === selectedOptionId);
            if (selectedOption) {
                totalScore += selectedOption.points;
            }
        }
    });
    
    const percentage = Math.round((totalScore / maxScore) * 100);
    const normalizedScore = Math.round((totalScore / (test.questions.length * 4)) * 100);
    
    // Обновление прогресса теста
    const testIndex = testsData.findIndex(t => t.id === testId);
    if (testIndex !== -1) {
        testsData[testIndex].progress = 100;
        
        // Сохранение результата
        const result = {
            testId,
            testTitle: test.title,
            category: test.category,
            score: totalScore,
            maxScore,
            percentage: normalizedScore,
            date: new Date().toISOString(),
            timestamp: Date.now(),
            progress: 100
        };
        
        currentState.testResults.push(result);
        
        // Сохранение в localStorage
        saveTestResult(result);
        
        // Обновление эмоционального анализа на основе результатов
        updateEmotionalAnalysis(test, normalizedScore);
        
        // Обновление рекомендаций на основе результатов
        updateRecommendations(test, normalizedScore);
        
        // Сохранение состояния
        saveState();
        
        // Обновление счетчика пройденных тестов
        updateCompletedTestsCount();
        
        // Показать результаты
        showResults(test, totalScore, maxScore, normalizedScore);
    }
}

// Сохранение результата теста
function saveTestResult(result) {
    let savedResults = JSON.parse(localStorage.getItem('testResults')) || [];
    savedResults = savedResults.filter(r => r.testId !== result.testId);
    savedResults.push(result);
    localStorage.setItem('testResults', JSON.stringify(savedResults));
}

// Показать результаты
function showResults(test, score, maxScore, percentage) {
    closeTestModal();
    
    const resultModal = document.getElementById('resultModal');
    const resultBody = document.getElementById('resultBody');
    
    if (!resultModal || !resultBody) return;
    
    // Заменяем старую функцию getResultDescription на новую
const getResultDescription = () => {
    // Для теста на стресс
    if (test.category === 'Стресс') {
        if (percentage < 30) {
            return 'С вами все в порядке, и вы не виноваты в том, что все порой идет наперекосяк. Все дело во внешних обстоятельствах. Ваше состояние во многом зависит от того, насколько стабильны и предсказуемы события вокруг вас, и от взаимодействия с окружающими — возможно, именно они истощают ваш ресурс.<br><br>Вы привыкли ориентироваться на окружающую обстановку, и ее неизбежные колебания выводят вас из равновесия, из-за чего вы постоянно находитесь в состоянии «боевой готовности». Это прямо влияет на вашу способность к восстановлению.<br><br><strong>Рекомендации:</strong> постарайтесь уделить внимание личным границам и определению приоритетов, чтобы снизить влияние окружающей среды на ваше состояние.';
        } else if (percentage < 50) {
            return 'Вы испытываете умеренный уровень стресса, что является естественной реакцией на современный ритм жизни. Ваше состояние балансирует между адаптацией к требованиям окружающей среды и сохранением внутреннего равновесия.<br><br>Периодическое напряжение может быть сигналом о необходимости пересмотра некоторых аспектов вашей жизни — возможно, какие-то обязательства или отношения требуют больше ресурсов, чем вы готовы отдавать.<br><br><strong>Рекомендации:</strong> практикуйте регулярные паузы для самонаблюдения, определите основные источники напряжения и разработайте стратегию их минимизации.';
        } else if (percentage < 70) {
            return 'Уровень стресса достаточно высокий, что может существенно влиять на ваше психологическое и физическое благополучие. Вы можете чувствовать постоянное напряжение, усталость или раздражительность, что мешает полноценному функционированию.<br><br>Это состояние может быть связано как с объективными сложностями в вашей жизни, так и с особенностями восприятия и реагирования на события. Важно различать, где заканчиваются внешние обстоятельства и начинается ваша личная реакция на них.<br><br><strong>Рекомендации:</strong> рассмотрите возможность консультации со специалистом, внедрите регулярные практики релаксации и пересмотрите свой распорядок дня, выделив время для восстановления.';
        } else {
            return 'Вы находитесь в состоянии повышенного стресса, которое требует внимания и поддержки. Такое напряжение может оказывать значительное влияние на все сферы жизни: от эмоционального состояния до физического здоровья.<br><br>Возможно, вы длительное время игнорировали сигналы своего организма или находились в хронически сложных условиях. Важно понимать, что это состояние — не ваша вина, а результат совокупности факторов, с которыми трудно справиться в одиночку.<br><br><strong>Рекомендации:</strong> обратитесь за профессиональной помощью к психологу или терапевту, временно снизьте нагрузку и создайте для себя безопасное пространство для восстановления.';
        }
    }
    
    // Для теста на эмоциональный интеллект
    if (test.category === 'Эмоции') {
        if (percentage < 30) {
            return 'Вы только начинаете знакомиться с миром своих эмоций. Это нормально — не все рождаются с развитым эмоциональным интеллектом. Возможно, в вашем окружении или культуре не уделялось достаточно внимания этой сфере.<br><br>Эмоции могут казаться сложными и непонятными, но они — важный источник информации о ваших потребностях и границах. Отсутствие навыков их распознавания не делает вас хуже других, это просто область для роста.<br><br><strong>Рекомендации:</strong> начните с простого — каждый день отмечайте, что вы чувствуете в разные моменты. Можно вести дневник эмоций или просто мысленно называть свои состояния.';
        } else if (percentage < 50) {
            return 'Вы находитесь на пути развития эмоционального интеллекта. Вы уже способны распознавать некоторые свои состояния, но иногда эмоции все еще могут захлестывать или казаться неясными.<br><br>Это нормальный этап роста, когда осознание чередуется с периодами путаницы. Помните, что эмоциональный интеллект — это навык, который развивается постепенно, через практику и самонаблюдение.<br><br><strong>Рекомендации:</strong> практикуйте эмпатию — пытайтесь понять, что чувствуют другие люди в разных ситуациях. Это поможет лучше понимать и свои собственные эмоции.';
        } else if (percentage < 70) {
            return 'У вас хороший уровень эмоционального интеллекта. Вы в целом понимаете свои чувства и можете распознавать эмоции других людей. Однако иногда могут возникать сложности с выражением эмоций или управлением ими в стрессовых ситуациях.<br><br>Вы уже прошли значительную часть пути в понимании своего внутреннего мира и теперь можете использовать эти знания для построения более качественных отношений и лучшего самопонимания.<br><br><strong>Рекомендации:</strong> развивайте навыки эмоциональной регуляции — учитесь выражать чувства экологично и находить здоровые способы справляться со сложными эмоциями.';
        } else {
            return 'У вас высокий уровень эмоционального интеллекта. Вы хорошо понимаете свои эмоции, способны распознавать чувства других людей и использовать это понимание в общении и принятии решений.<br><br>Это ценное качество, которое помогает строить глубокие отношения, эффективно решать конфликты и поддерживать психологическое благополучие. Вы, скорее всего, являетесь опорой для близких и умеете создавать эмоционально безопасную атмосферу вокруг себя.<br><br><strong>Рекомендации:</strong> делитесь своими навыками с другими — ваш опыт может помочь тем, кто только начинает развивать эмоциональный интеллект.';
        }
    }
    
    // Для теста на тревожность
    if (test.category === 'Тревога') {
        if (percentage < 30) {
            return 'Уровень тревожности в пределах нормы. Вы спокойно относитесь к неопределенности и способны адаптироваться к изменениям без излишнего беспокойства. Это говорит о хорошей психологической устойчивости и здоровых механизмах совладания со стрессом.<br><br>Вы, вероятно, умеете отличать реальные поводы для беспокойства от надуманных и не склонны тратить энергию на тревогу о вещах, которые не можете контролировать.<br><br><strong>Рекомендации:</strong> поддерживайте текущие практики заботы о себе и продолжайте развивать навыки эмоциональной регуляции для сохранения этого баланса.';
        } else if (percentage < 50) {
            return 'Умеренный уровень тревожности, который может периодически возникать в ответ на стрессовые ситуации или неопределенность. Это нормальная реакция психики на вызовы современной жизни.<br><br>Вы, возможно, замечаете, что в некоторые периоды тревога усиливается, но в целом справляетесь с ней и не позволяете ей существенно влиять на качество вашей жизни. Важно научиться распознавать ранние признаки повышения тревожности.<br><br><strong>Рекомендации:</strong> освойте техники заземления и дыхательные упражнения для мгновенного снижения тревоги в моменты ее усиления.';
        } else if (percentage < 70) {
            return 'Повышенный уровень тревожности, который может периодически мешать вашей повседневной жизни. Вы, возможно, часто беспокоитесь о будущем, испытываете трудности с расслаблением или замечаете физические симптомы тревоги.<br><br>Такое состояние может быть связано с длительным стрессом, нерешенными проблемами или особенностями восприятия. Тревога — это сигнал о том, что что-то в вашей жизни требует внимания и изменений.<br><br><strong>Рекомендации:</strong> рассмотрите возможность работы с психологом, практикуйте техники осознанности и постепенно расширяйте зону комфорта, сталкиваясь с умеренными вызовами.';
        } else {
            return 'Высокий уровень тревожности, который существенно влияет на ваше благополучие. Возможно, вы испытываете постоянное беспокойство, трудности с концентрацией, проблемы со сном или физические симптомы тревоги.<br><br>Важно понимать, что такое состояние — не ваша вина, а результат сочетания различных факторов: биологических, психологических и социальных. Тревога может быть очень изнурительной, но с ней можно работать и научиться снижать ее влияние.<br><br><strong>Рекомендации:</strong> обратитесь за профессиональной помощью к психотерапевту или психиатру, создайте себе поддерживающее окружение и практикуйте регулярные техники саморегуляции.';
        }
    }
    
    // Для теста на депрессию
    if (test.category === 'Депрессия') {
        if (percentage < 30) {
            return 'Признаки депрессии минимальны. У вас хорошее настроение, достаточный уровень энергии и интереса к жизни. Это говорит о здоровом психологическом состоянии и эффективных механизмах адаптации.<br><br>Вы, вероятно, умеете справляться с трудностями, находите радость в повседневных делах и поддерживаете баланс между разными сферами жизни. Такое состояние стоит ценить и бережно поддерживать.<br><br><strong>Рекомендации:</strong> продолжайте практиковать здоровые привычки, поддерживайте социальные связи и развивайте навыки самопомощи на будущее.';
        } else if (percentage < 50) {
            return 'Некоторые признаки сниженного настроения присутствуют, но они не достигают уровня клинической депрессии. Возможно, вы переживаете сложный период или столкнулись с трудностями, которые временно влияют на ваше эмоциональное состояние.<br><br>Это нормально — испытывать грусть, усталость или потерю интереса в ответ на стрессовые события. Важно давать себе время и пространство для переживания этих чувств, не требуя от себя постоянной продуктивности и радости.<br><br><strong>Рекомендации:</strong> уделяйте внимание базовым потребностям — сну, питанию, физической активности, и по возможности делитесь своими переживаниями с близкими или специалистом.';
        } else if (percentage < 70) {
            return 'Заметные признаки депрессивного состояния, которые могут влиять на ваше функционирование. Вы, возможно, испытываете стойкое снижение настроения, потерю энергии, трудности с концентрацией или изменения аппетита и сна.<br><br>Такое состояние требует внимания и заботы. Депрессия — это не слабость и не лень, а серьезное состояние, которое затрагивает и тело, и психику. Важно относиться к себе с состраданием и искать поддержку.<br><br><strong>Рекомендации:</strong> обратитесь за консультацией к психологу или психиатру, начните с малых шагов по уходу за собой и не стесняйтесь просить о помощи у близких.';
        } else {
            return 'Выраженные признаки депрессии, которые значительно влияют на качество вашей жизни. Возможно, вы испытываете глубокую печаль, безнадежность, потерю интереса ко всему, сильную усталость или мысли о бессмысленности.<br><br>Это тяжелое состояние, но важно помнить, что депрессия поддается лечению, и миллионы людей справились с подобными переживаниями. Вы не виноваты в своем состоянии — депрессия может возникнуть у любого человека под воздействием различных факторов.<br><br><strong>Рекомендации:</strong> как можно скорее обратитесь к психиатру для оценки состояния и подбора лечения, создайте вокруг себя безопасную поддерживающую среду и помните, что это состояние временное, даже если сейчас так не кажется.';
        }
    }
    
    // Общий случай (если категория не определена)
    if (percentage < 30) return 'Низкий уровень. Рекомендуется обратить внимание на эту сферу и рассмотреть возможность консультации со специалистом.';
    if (percentage < 50) return 'Умеренный уровень. Есть потенциал для улучшения. Рекомендуется практиковать техники саморегуляции.';
    if (percentage < 75) return 'Средний уровень. Вы справляетесь, но есть возможности для роста. Продолжайте работать над собой.';
    if (percentage < 90) return 'Высокий уровень. Хорошие показатели. Продолжайте поддерживать здоровые привычки.';
    return 'Отличный результат! Показатели на очень высоком уровне.';
};
    
    const getRecommendations = () => {
        const recommendations = [];
        
        if (percentage < 50) {
            recommendations.push('Запланируйте консультацию с психологом');
            recommendations.push('Начните вести дневник эмоций');
            recommendations.push('Практикуйте дыхательные упражнения ежедневно');
            recommendations.push('Установите регулярный режим сна');
        } else if (percentage < 75) {
            recommendations.push('Продолжайте практиковать техники саморегуляции');
            recommendations.push('Развивайте навыки осознанности');
            recommendations.push('Уделяйте время хобби и отдыху');
            recommendations.push('Проходите тест регулярно для отслеживания динамики');
        } else {
            recommendations.push('Поделитесь своими успехами с близкими');
            recommendations.push('Помогите другим, поделившись опытом');
            recommendations.push('Продолжайте поддерживать здоровый образ жизни');
            recommendations.push('Рассмотрите возможность стать наставником');
        }
        
        return recommendations;
    };
    
    const getInsights = () => {
        const insights = [
            `Ваш результат: ${percentage}% (${score} из ${maxScore} баллов)`,
            'Результат сохранен в вашем профиле',
            'Следующий тест рекомендуется пройти через 2-4 недели',
            'Динамика будет отображена в разделе "Анализ состояния"'
        ];
        
        if (test.category === 'Стресс' && percentage > 70) {
            insights.push('Вы хорошо справляетесь со стрессом. Продолжайте в том же духе!');
        }
        
        if (test.category === 'Тревога' && percentage > 70) {
            insights.push('Уровень тревожности в норме. Отличный результат!');
        }
        
        return insights;
    };
    
    resultBody.innerHTML = `
        <div class="result-header">
            <h2 class="result-title">Результаты теста</h2>
            <div class="result-category" style="background: ${test.color}20; color: ${test.color}">
                ${test.category}
            </div>
        </div>
        
        <div class="result-score">${percentage}%</div>
        
        <div class="result-scale">
            <div class="scale-labels">
                <span>Низкий</span>
                <span>Высокий</span>
            </div>
            <div class="scale-bar">
                <div class="scale-fill" style="width: ${percentage}%; background: ${test.color}"></div>
                <div class="scale-marker" style="left: ${percentage}%"></div>
            </div>
        </div>
        
        <div class="result-description">${getResultDescription()}</div>
        
        ${percentage < 50 ? '' : `
        <div class="result-insights">
            <h3>
                <i class="fas fa-chart-bar"></i>
                Ключевые выводы
            </h3>
            <ul>
                ${getInsights().map(insight => `<li>${insight}</li>`).join('')}
            </ul>
        </div>
        
        <div class="result-recommendations">
            <h3>
                <i class="fas fa-lightbulb"></i>
                Рекомендации
            </h3>
            <div class="recommendations-grid">
                ${getRecommendations().map(rec => `
                    <div class="recommendation-card">
                        <div class="recommendation-icon">✓</div>
                        <div class="recommendation-text">${rec}</div>
                    </div>
                `).join('')}
            </div>
        </div>`}
        
        <div class="result-actions">
            <button class="nav-button" onclick="closeResultModalHandler();">
                <i class="fas fa-home"></i> На главную
            </button>
            <button class="nav-button primary" onclick="shareResults()">
                <i class="fas fa-share-alt"></i> Поделиться
            </button>
        </div>
    `;
    
    resultModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Обновление эмоционального анализа на основе результатов теста
function updateEmotionalAnalysis(test, percentage) {
    // Обновляем уровень эмоций на основе результатов теста
    currentState.emotions.forEach(emotion => {
        if (test.category === 'Стресс' && emotion.emotion === 'Напряжение') {
            const change = Math.round((100 - percentage) / 10);
            emotion.level = Math.min(100, Math.max(0, emotion.level + change));
            emotion.description = 'После прохождения теста на стресс уровень напряжения изменился.';
        }
        
        if (test.category === 'Тревога' && emotion.emotion === 'Тревога') {
            const change = Math.round((100 - percentage) / 8);
            emotion.level = Math.min(100, Math.max(0, emotion.level + change));
            emotion.description = 'Уровень тревожности обновлен на основе результатов теста.';
        }
        
        if (test.category === 'Депрессия' && emotion.emotion === 'Энергия') {
            const change = Math.round(-((100 - percentage) / 15));
            emotion.level = Math.min(100, Math.max(0, emotion.level + change));
            emotion.description = 'Уровень энергии скорректирован после теста на депрессию.';
        }
        
        if (test.category === 'Эмоции' && emotion.emotion === 'Фокус') {
            const change = Math.round(percentage / 10);
            emotion.level = Math.min(100, Math.max(0, emotion.level + change));
            emotion.description = 'Концентрация внимания улучшилась после работы над эмоциональным интеллектом.';
        }
        
        if (percentage > 80 && emotion.emotion === 'Фокус') {
            emotion.level = Math.min(100, emotion.level + 5);
        }
    });
    
    // Обновляем UI эмоций
    loadEmotions();
    saveState();
}

// Обновление рекомендаций на основе результатов теста
function updateRecommendations(test, percentage) {
    // Генерируем новые рекомендации на основе результатов
    let newRecommendations = [];
    
    if (percentage < 30) {
        // Для низких результатов добавляем более интенсивные рекомендации
        newRecommendations = [
            { icon: 'fas fa-user-md', text: 'Запланируйте консультацию со специалистом' },
            { icon: 'fas fa-book-medical', text: 'Начните вести дневник самонаблюдения' },
            { icon: 'fas fa-hand-holding-heart', text: 'Обратитесь за поддержкой к близким' }
        ];
    } else if (percentage < 60) {
        // Для средних результатов
        newRecommendations = generateNewRecommendations(3);
    } else {
        // Для высоких результатов
        newRecommendations = [
            { icon: 'fas fa-share-alt', text: 'Поделитесь своими успехами с другими' },
            { icon: 'fas fa-hands-helping', text: 'Помогите кому-то, кто сталкивается с похожими проблемами' },
            { icon: 'fas fa-trophy', text: 'Поставьте новую цель для саморазвития' }
        ];
    }
    
    // Сохраняем новые рекомендации
    localStorage.setItem('recommendations', JSON.stringify(newRecommendations));
    
    // Обновляем UI рекомендаций
    loadRecommendations();
}

// Поделиться результатами
function shareResults() {
    if (navigator.share) {
        navigator.share({
            title: 'Мои результаты психологического теста',
            text: `Я только что прошел тест "${currentState.currentTest?.title}" на платформе ПсихоТесты!`,
            url: window.location.href
        });
    } else {
        showNotification('Скопируйте ссылку на страницу, чтобы поделиться результатами', 'info');
    }
}

// Закрытие модального окна результатов
function closeResultModalHandler() {
    const resultModal = document.getElementById('resultModal');
    if (resultModal) {
        resultModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        updateTestsList();
    }
}

// Обновление списка тестов
function updateTestsList() {
    loadTests();
}

// Показать уведомление
function showNotification(message, type = 'info') {
    // Удаляем предыдущие уведомления
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border-left: 4px solid ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
    `;
    
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 5 секунд
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Сохранение состояния
function saveState() {
    try {
        localStorage.setItem('psychoTestsState', JSON.stringify({
            isLoggedIn: currentState.isLoggedIn,
            testResults: currentState.testResults,
            emotions: currentState.emotions,
            activeFilter: currentState.activeFilter
        }));
    } catch (e) {
        console.warn('Не удалось сохранить состояние:', e);
    }
}

// Экспорт функций для глобального использования
window.closeTestModal = closeTestModal;
window.closeResultModalHandler = closeResultModalHandler;
window.updateTestsList = updateTestsList;
window.setFilter = setFilter;
window.shareResults = shareResults;
window.resetAllTestResults = resetAllTestResults;