const art = [
 [
  "studio",
  "stickers/01-studio.webp",
  "Монитор, микрофон и пульт AuraCast",
  "AuraCast monitor, microphone, and control deck",
  "1180",
  "821"
 ],
 [
  "sources",
  "stickers/02-sources.webp",
  "Три слоя захвата: экран, окно и камера",
  "Three capture layers: display, window, and camera",
  "1180",
  "884"
 ],
 [
  "multistream",
  "stickers/03-multistream.webp",
  "Экраны Twitch, Kick и YouTube",
  "Twitch, Kick, and YouTube displays",
  "1180",
  "908"
 ],
 [
  "notch",
  "stickers/04-notch.webp",
  "Игровой экран с компактным управлением эфиром",
  "Gaming display with compact on-air controls",
  "1180",
  "755"
 ],
 [
  "chat",
  "stickers/05-chat.webp",
  "Сообщения Twitch, Kick и YouTube сверху вниз",
  "Chat messages from Twitch, Kick and YouTube, top to bottom",
  "1180",
  "819"
 ],
 [
  "audio",
  "stickers/06-audio.webp",
  "Микрофон, микшер и звуковая волна",
  "Microphone, mixer, and sound wave",
  "1053",
  "950"
 ],
 [
  "camera",
  "stickers/07-camera.webp",
  "Объектив камеры с портретом",
  "Camera lens with portrait",
  "1180",
  "897"
 ],
 [
  "media",
  "stickers/08-media.webp",
  "Видеокадры на киноплёнке",
  "Film strip with video frames",
  "1180",
  "886"
 ],
 [
  "overlays",
  "stickers/09-overlays.webp",
  "Экран трансляции с графическим оверлеем",
  "Broadcast display with graphics overlay",
  "1180",
  "915"
 ],
 [
  "themes",
  "stickers/10-themes.webp",
  "Образцы материалов тем оформления",
  "Material samples for studio themes",
  "1180",
  "810"
 ],
 [
  "core",
  "stickers/11-core.webp",
  "Механическое медиаядро",
  "Mechanical media engine",
  "1180",
  "835"
 ],
 [
  "encode",
  "stickers/12-encode.webp",
  "Видеокарта аппаратного кодирования",
  "Graphics card for hardware encoding",
  "1180",
  "830"
 ],
 [
  "cloud",
  "stickers/13-cloud.webp",
  "Компьютер и облачный модуль, соединённые красным кабелем",
  "Computer and cloud module connected by a red cable",
  "1180",
  "619"
 ],
 [
  "account",
  "stickers/14-account.webp",
  "Карточка профиля и привязанное устройство",
  "Profile pass and linked device",
  "1138",
  "757"
 ],
 [
  "vision",
  "stickers/15-vision.webp",
  "Раскрытая книга с дорожной картой",
  "Open book with project roadmap",
  "1180",
  "718"
 ],
 [
  "partners",
  "stickers/16-partners.webp",
  "Рукопожатие партнёров",
  "Partners shaking hands",
  "1180",
  "561"
 ],
 [
  "community",
  "stickers/17-community.webp",
  "Сообщество из трёх авторов",
  "Community of three creators",
  "1180",
  "934"
 ],
 [
  "download",
  "stickers/18-download.webp",
  "Стрелка загрузки в доке Windows",
  "Download arrow in a Windows dock",
  "1180",
  "938"
 ]
];

// Menu name, heading with accent, body text. The IDs and illustrations follow R15.
const copy = {
ru:[
["Студия","Студия прямых|трансляций","Запускайте эфир на Twitch, YouTube и Kick с одного ПК. Соберите сцену, настройте звук и управляйте трансляцией прямо из игры."],
["Источники","Соберите|свой кадр","Покажите весь экран или выберите окно игры. Добавьте камеру и переместите её в угол, где она не закроет карту или счёт. Результат сразу виден в предпросмотре."],
["Мультистрим","Одна сцена,|три площадки","Для каждого канала можно задать свой битрейт. Выберите площадки, чтобы оценить общую скорость отдачи для эфира."],
["Quick Notch","Пульт|поверх игры","Quick Notch показывает время эфира и состояние микрофона поверх игрового окна. Разверните панель, чтобы открыть чат, включить запись или отключить микрофон."],
["Общий чат","Сообщения|в одной ленте","Во время игры следите за чатами подключённых каналов в одном окне. Метка рядом с именем показывает, откуда пишет зритель. Доступ к чату зависит от прав аккаунта."],
["Аудиомикшер","Баланс голоса|и игры","Убавьте звук игры, сохранив громкость микрофона. Шкалы микшера показывают уровень каждого источника, а шумоподавление помогает убрать фоновый гул."],
["Камера","Камера|в кадре","Начните эфир с разговора на весь экран. Когда запустите игру, уменьшите изображение камеры и выберите для него место в сцене."],
["Запись и клипы","От записи|к клипу","Сохраните видео в MP4 на компьютере во время эфира или отдельно от него. В Media Studio отметьте начало и конец удачного эпизода и экспортируйте его отдельным клипом."],
["Виджеты","Оповещения|в эфире","Добавьте уведомления DonationAlerts, цель сбора или QR-код. Проверьте расположение в предпросмотре, чтобы графика оставалась видна и не мешала следить за игрой."],
["Темы студии","Оформление|эфира","Подберите тему для студии и заставки для начала, паузы и завершения трансляции. Смена оформления сохраняет настройки звука и выходов на площадки."],
["Медиаядро","Собственное|ядро на C++","AuraCast Core захватывает экран и звук, собирает сцену и передаёт видео на площадки. Ядро работает отдельным процессом Windows. Для запуска студии не требуется OBS."],
["Кодирование","Кодирование|на видеокарте","Студия использует NVIDIA NVENC или AMD AMF на совместимых видеокартах. Выбор разрешения зависит от оборудования, нагрузки игры и ограничений площадки."],
["Маршрут видео","С компьютера|на площадку","Видео кодируется на вашем ПК и уходит прямо на выбранные каналы. Сервер AuraCast проверяет доступ и получает от площадок сообщения чата и доступную статистику."],
["Профиль","Ваш|AuraCast ID","В мини-приложении Telegram проверьте статус бета-доступа и список устройств. Если возникла проблема со входом, укажите AuraCast ID в письме поддержке."],
["О проекте","Как развивается|AuraCast","Алексей Зеленин больше года разрабатывает студию для тех, кто сам ведёт и режиссирует эфир. Участники закрытой беты уже проводят трансляции. Следующая задача — проверить стабильность на разных ПК."],
["Инвесторам","Инвестиции|и партнёрство","Ищем инвестора и партнёра для пилота. В прямых эфирах измерим время настройки, нагрузку на ПК и частоту сбоев."],
["Сообщество","Обратная связь|от стримеров","Новости и инструкции выходят в Telegram. Если заметили сбой, укажите в письме площадку, видеокарту и действия перед ошибкой."],
["Бета-доступ","Доступ|к закрытой бете","В Telegram найдёте условия участия и инструкцию по установке. Подключите свой канал и проверьте сцену и звук в тестовом эфире."]
],
en:[
["Studio","Your live|streaming studio","Go live on Twitch, YouTube and Kick from one PC. Build a scene, mix your audio and control the stream while you play."],
["Sources","Set up|your scene","Share your entire screen or select a game window. Add your camera, then move it to a corner where it won’t cover the map or score. Check the result in the preview."],
["Multistream","One scene,|three channels","Set a different bitrate for each channel. Choose destinations to estimate the upload bandwidth you’ll need."],
["Quick Notch","Controls|over your game","Quick Notch shows your stream timer and microphone status over the game. Expand the panel to open chat, start recording or mute your microphone."],
["Live chat","One feed|for every chat","Read messages from connected channels in one place. A label beside each name tells you where the viewer is watching. Chat availability depends on account permissions."],
["Mixer","Keep your|voice clear","Turn down the game while keeping your microphone level steady. Meters show each source separately, and noise suppression helps reduce background hum."],
["Camera","Frame|your camera","Start with a full-screen conversation. When the game begins, shrink the camera feed and choose where it belongs in your scene."],
["Recording & clips","From stream|to clip","Save an MP4 on your PC while streaming or record separately. In Media Studio, mark the start and end of a highlight and export it as a standalone clip."],
["Widgets","On-screen|alerts","Add DonationAlerts notifications, a fundraising goal or a QR code. Check the preview to make sure the graphics are easy to see and leave the action in view."],
["Studio themes","Style your|broadcast","Choose a studio theme and matching screens for the opening, breaks and sign-off. Your audio settings and channel outputs stay in place when you switch themes."],
["Media engine","A dedicated|C++ engine","AuraCast Core captures the screen and audio, composes the scene and sends video to streaming platforms. It runs in a separate Windows process, independently of OBS."],
["Encoding","GPU video|encoding","AuraCast uses NVIDIA NVENC or AMD AMF on compatible hardware. The best resolution depends on your graphics card, the game’s workload and channel limits."],
["Video routing","From your PC|to your channel","Your computer encodes the video and sends it directly to each platform. The AuraCast server verifies access and retrieves available chat messages and channel statistics."],
["Profile","Your|AuraCast ID","Check your beta access and linked devices in the Telegram mini app. If you have trouble signing in, include your AuraCast ID in your support email."],
["About","The story of|AuraCast","Alexey Zelenin has spent over a year building a studio for creators who run their own broadcasts. Closed beta testers are streaming with it. Next up is reliability testing across different PCs."],
["Investors","Investors|and partners","We’re looking for an investor and a pilot partner to measure setup time, PC load and interruptions during live broadcasts."],
["Community","Creator|feedback","Follow release notes and setup guides on Telegram. When reporting an issue, include the streaming platform, graphics card and the steps leading up to the problem."],
["Beta access","Join the|closed beta","Open the AuraCast Telegram channel for current access instructions. Install the studio on your Windows PC, connect a channel and check your scene and audio in a test stream."]
]};
const info = {
core:[
["Устройство студии","Studio architecture"],
["Захват видео","Video capture","DXGI получает кадры экрана, Windows Graphics Capture — отдельного окна. Веб-камера подключается через Media Foundation.","DXGI captures the display and Windows Graphics Capture handles individual windows. Webcams connect through Media Foundation."],
["Сцена и звук","Scene and sound","Ядро на C++17 объединяет видео, текст и медиаслои. WASAPI получает звук системы и микрофона. Для предпросмотра используется Direct3D 11.","The C++17 engine combines video, text and media layers. WASAPI captures system and microphone audio. Direct3D 11 powers the preview."],
["Управление","Studio controls","Интерфейс на Electron и React передаёт команды ядру. Для каждой площадки ядро создаёт отдельное подключение.","The Electron and React interface sends commands to the engine. The engine creates a separate connection for each destination."]],
encode:[
["Профили бета-версии","Beta profiles"],
["Видео","Video","H.264, 60 кадров/с, ключевой кадр каждые 2 секунды. Профили 16∶9 — 1280 × 720, 1920 × 1080 и 2560 × 1440.","H.264 at 60 fps with a two-second keyframe interval. The 16∶9 profiles are 1280 × 720, 1920 × 1080 and 2560 × 1440."],
["Кодировщики","Encoders","Аппаратные NVENC и AMF. Для 720p предусмотрен программный вариант x264. Доступные режимы зависят от драйвера и оборудования.","Hardware encoding via NVENC or AMF. A software x264 option is available for 720p. Actual modes depend on hardware and drivers."],
["Звук эфира","Stream audio","Стерео AAC, 48 кГц, базовый битрейт 160 кбит/с. Для микрофона доступно шумоподавление WebRTC.","Stereo AAC at 48 kHz, with a default bitrate of 160 kbps. WebRTC noise suppression is available for the microphone."]],
cloud:[
["Как идёт трансляция","How streaming works"],
["На компьютере","On the PC","Студия захватывает изображение и звук, собирает кадр и кодирует видео. Локальная запись сохраняется на диске.","The studio captures video and audio, composes the scene and encodes the video. Local recordings are stored on disk."],
["На площадке","At the destination","Каждый канал получает отдельный поток по RTMP или RTMPS. При одновременном запуске нескольких выходов их битрейты складываются.","Each channel receives its own RTMP or RTMPS stream. When you use multiple outputs, the bitrates add up."],
["На сервере AuraCast","On the AuraCast server","Сервер обслуживает лицензии и интеграции. Ему не нужно перекодировать видеопоток. Полнота статистики зависит от площадки и прав аккаунта.","The service manages licenses and integrations without transcoding the stream. Statistics depend on platform support and account permissions."]],
vision:[
["О проекте","About the project"],
["Для кого","Who it serves","Автор ведёт игру, общается со зрителями и сам управляет трансляцией. В AuraCast он может собрать сцену в студии, а во время игры пользоваться компактным пультом.","Creators play, talk to viewers and produce the stream themselves. They set up a scene in the studio and use a compact overlay during the game."],
["Что проверено","What has been tested","В декабре 2026 года сборка 1.0.3-beta.8 прошла 64 из 64 автоматических проверок логики. Часть тестов имитирует устройства. Нагрузку во время игры предстоит измерить отдельно.","In December 2026, build 1.0.3-beta.8 passed 64 of 64 automated logic checks. Some use simulated devices. In-game performance still needs separate measurement."],
["Следующий этап","Next milestone","В планах — сравнить нагрузку на ПК с NVIDIA и AMD, улучшить работу с клипами и расширить интеграции. Пилот с авторами поможет расставить приоритеты.","Plans include comparing performance on NVIDIA and AMD PCs, improving clip editing and expanding integrations. A creator pilot will help set priorities."]],
partners:[
["Инвесторам","For investors"],
["Стадия проекта","Project stage","Основатель Алексей Зеленин развивает AuraCast самостоятельно. Студия находится в закрытой бете. По состоянию на декабрь 2026 года продаж ещё нет.","Founder Alexey Zelenin develops AuraCast independently. The studio is in closed beta, with no sales as of December 2026."],
["Коммерческая гипотеза","Business hypothesis","Игровым сервисам и организаторам серий эфиров предлагаем проверить модель лицензии на активного автора. Отдельно можно обсудить фирменное оформление и поддержку.","We propose testing per-active-creator licensing with gaming services and broadcast organizers. Custom branding and support can be discussed separately."],
["Что предлагаем обсудить","What we’re looking for","Финансирование планируем направить на тесты с разными видеокартами и устранение сбоев. Для пилота ищем партнёра с группой авторов. На демонстрации покажем запуск эфира на две площадки и согласуем критерии успеха.","We seek funding to validate reliability across PC configurations and a partner with a group of creators. The demo covers a two-platform broadcast and proposed success criteria."]],
pilot:[
["План пилота","Pilot plan"],
["Неделя 1 · Подготовка","Week 1 · Setup","Партнёр подбирает десять авторов и тестовые ПК. AuraCast предоставляет сборку и поддержку. Сравним нагрузку в игре с эфиром и без него на NVIDIA и AMD.","The partner recruits ten creators and provides test PCs. AuraCast supplies the build and support. We’ll compare game performance with and without streaming on NVIDIA and AMD."],
["Недели 2–3 · Эфиры","Weeks 2–3 · Streams","Каждый автор проведёт два эфира по часу. Зафиксируем время настройки, пропуски кадров, нагрузку на процессор и видеокарту, а также остановки студии.","We propose two one-hour broadcasts per creator, tracking setup time, dropped frames, CPU and GPU load, and interruptions."],
["Неделя 4 · Оценка","Week 4 · Evaluation","Цели пилота — минимум 8 из 10 авторов выходят в эфир за 15 минут после подключения аккаунтов, минимум 18 из 20 эфиров проходят без аварийной остановки или перезапуска. Это предлагаемые критерии для будущих испытаний.","Proposed targets are at least 8 of 10 creators going live within 15 minutes of connecting accounts and at least 18 of 20 streams finishing without a crash or restart. These are goals for a future trial."]]
};
