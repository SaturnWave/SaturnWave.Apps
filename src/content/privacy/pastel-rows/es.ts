import type { PrivacyPolicy } from "../../policy";

export const es: PrivacyPolicy = {
  title: "Política de privacidad",
  updated: "31 de diciembre de 2026",
  intro:
    "Esta política explica qué hace con tus datos el juego Pastel Rows, creado por SaturnWave. Se aplica al juego en Android. Las compras y los anuncios llegan con la versión 1.3; las versiones anteriores no tienen ni lo uno ni lo otro.",
  sections: [
    {
      heading: "En resumen",
      paragraphs: [
        "Clásico y Aventura se juegan en tu teléfono sin cuenta. La primera vez que abres el Reto diario o la Liga, recoges un premio guardado en el servidor o compras algo, el juego crea una cuenta de jugador anónima en los servidores de Unity Gaming Services, para poder comprobar las puntuaciones y las compras. El juego nunca te pide tu nombre, tu correo electrónico ni una contraseña. Las compras se hacen a través de Google Play. Los anuncios vienen de Google, que recibe para ello el ID de publicidad de tu teléfono; tú eliges si pueden ser personalizados. No usamos ninguna herramienta de análisis propia.",
      ],
    },
    {
      heading: "Quién es responsable",
      paragraphs: [
        "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canadá, es responsable de los datos que se describen aquí. Puedes escribirnos a saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Lo que se queda en tu teléfono",
      paragraphs: [
        "El juego guarda en tu teléfono tu avance, tus récords, tu cartera (oro, vidas y potenciadores), tus ajustes, tu elección sobre los anuncios y tus intentos sin terminar del Reto diario y de la Liga.",
        "También pregunta a Google Play a qué país pertenece tu cuenta de Google Play, porque las reglas del cofre diario y de los anuncios cambian según el país. La respuesta se queda en tu teléfono.",
        "Los recordatorios que puedes activar (vidas recargadas, nuevo Reto diario) se programan en el propio teléfono; no se envía nada para ellos.",
      ],
    },
    {
      heading: "Tu cuenta de jugador",
      paragraphs: [
        "La cuenta tiene un ID de jugador aleatorio y un nombre visible que el juego forma con dos palabras y un número, por ejemplo «Zorro ámbar 4821». No puedes escribir un nombre, y no se envía ningún texto que escribas.",
        "La cuenta contiene tu saldo de oro, los premios que has recogido, tus compras y tus intentos del Reto diario, del Torneo y de la Liga: tus jugadas y tu puntuación. Nuestro código de servidor en Unity repite cada intento para comprobar su puntuación, así que un juego modificado no puede enviar una falsa. La cuenta se conserva hasta que la elimines.",
      ],
    },
    {
      heading: "Lo que ven otros jugadores",
      paragraphs: [
        "Tu nombre visible y tus puntuaciones aparecen en las clasificaciones del Reto diario y del Torneo y en tu grupo de Liga. En los grupos de Liga puede haber jugadores controlados por el ordenador; siempre aparecen marcados como bots. Las clasificaciones se borran a los 35 días y los grupos de Liga a las 5 semanas.",
      ],
    },
    {
      heading: "Compras",
      paragraphs: [
        "Las compras las realiza Google Play; los datos de tu tarjeta y de pago nunca llegan al juego ni a nosotros. En cada compra, el juego da a Google Play una marca de tu cuenta de jugador, un código que no muestra tu ID de jugador, para que nadie más pueda usar la compra.",
        "Para saber si una compra es real, el juego envía el producto y el comprobante que dio Google Play a nuestro código de servidor en Unity. El servidor lo consulta con Google Play y guarda el resultado en tu cuenta: el producto, la fecha, el número de transacción y si se reembolsó. El oro de una compra reembolsada se retira. Google Play también nos muestra su lista de pedidos (por ejemplo, el número de pedido, el producto, el precio y el país) para la contabilidad. Los reembolsos se piden a Google Play.",
      ],
    },
    {
      heading: "Anuncios",
      paragraphs: [
        "El juego muestra anuncios de Google AdMob: de vez en cuando entre dos partidas, y cuando eliges ver uno para continuar una partida. No hay ninguno durante el Reto diario, el torneo y la Liga. La compra «Sin anuncios» quita los anuncios entre partidas.",
        "Los anuncios los elige Google, no nosotros. La biblioteca de anuncios de Google incluida en el juego recoge el ID de publicidad de tu teléfono y el ID de conjunto de aplicaciones (app set ID), la dirección IP de tu conexión (que indica aproximadamente dónde estás), cómo usas el juego y sus anuncios (por ejemplo, inicios, toques y vídeos vistos) y datos técnicos sobre cómo funciona el juego, incluidos informes de errores con el modelo y la versión del sistema de tu teléfono. Google usa estos datos para mostrar y medir anuncios, para limitar cuántas veces ves el mismo, para análisis y contra el fraude. No damos a Google tu ID de jugador, tus puntuaciones ni tus compras para los anuncios, y Google solo nos muestra totales.",
        "Google es responsable de lo que hace con estos datos. Lo explica aquí: https://policies.google.com/technologies/partner-sites?hl=es",
      ],
    },
    {
      heading: "Anuncios personalizados: tú eliges",
      paragraphs: [
        "Los anuncios personalizados se eligen según los intereses que Google ve en tu uso de aplicaciones y sitios web. El juego funciona igual estén activados o no.",
        "En el Espacio Económico Europeo, el Reino Unido y Suiza, el formulario de Google te pide que elijas antes de que se cargue el primer anuncio. En Estados Unidos, el formulario de Google te permite rechazarlos si la ley de tu estado te da ese derecho. Puedes cambiar tu elección en cualquier momento en Ajustes > Gestionar anuncios.",
        "En Turquía, y mientras el juego no sepa tu país, los anuncios personalizados están desactivados. Solo se usan si tú activas Ajustes > Anuncios personalizados, y puedes volver a desactivarlos en cualquier momento.",
        "En todos los demás países, los anuncios personalizados están activados al principio, y puedes desactivarlos en cualquier momento en Ajustes > Anuncios personalizados.",
        "Los anuncios no personalizados también pueden usar el ID de publicidad para limitar cuántas veces ves un anuncio, para medir anuncios y contra el fraude. Puedes restablecer o eliminar el ID de publicidad en los ajustes de tu teléfono, en Google > Anuncios o en Privacidad > Anuncios, según el teléfono.",
      ],
    },
    {
      heading: "Lo que recibe Unity",
      paragraphs: [
        "Unity Technologies gestiona para nosotros la cuenta de jugador, su almacenamiento, nuestro código de servidor y las clasificaciones (Unity Gaming Services). Cuando el juego se conecta, las bibliotecas de Unity también le envían los datos técnicos que necesitan estos servicios, como un ID que Unity asigna a esta instalación, el modelo y la versión del sistema de tu teléfono, la versión del juego y la dirección IP de tu conexión. Unity no recibe tu ID de publicidad. Unity guarda los registros de nuestro código de servidor durante 7 días; nunca contienen tu ID de jugador. A lo que Unity hace con estos datos se aplica su propia política de privacidad: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Copias de seguridad, reinstalación y teléfonos nuevos",
      paragraphs: [
        "El juego desactiva la copia de seguridad automática de Android. Si pasas a un teléfono nuevo con la transferencia de teléfono a teléfono de Android, pueden venir los archivos del juego y su inicio de sesión, y con ellos tu cuenta.",
        "Si desinstalas el juego o cambias de teléfono sin esa transferencia, el juego empieza de cero con una cuenta nueva. La cuenta anterior sigue en el servidor hasta que nos pidas que la eliminemos.",
      ],
    },
    {
      heading: "Eliminar tus datos",
      paragraphs: [
        "En el juego: Ajustes > Cuenta > Eliminar cuenta borra del servidor tu cuenta con su oro, premios, compras, intentos y puntuaciones; tú eliges si también se borra la partida guardada en el teléfono. Al desinstalar el juego se borran todos sus datos del teléfono.",
        "Si ya no tienes el juego, escribe a saturnwave.apps@gmail.com con tu código de jugador (aparece en Ajustes > Cuenta) y eliminaremos tu cuenta en unos días.",
        "Después de eliminarla, las puntuaciones ya contadas en un grupo de Liga siguen allí sin tu nombre ni tu ID hasta que se borre el grupo (como máximo 5 semanas), el control antitrampas conserva una marca anónima durante 3 días y los registros del servidor desaparecen en 7 días. Conservamos una solicitud por correo, con su código de jugador, durante 30 días como constancia de nuestra respuesta. Para prevenir el fraude, se guarda un registro de cada compra (la tienda, el producto, la fecha, el número de transacción y si se reembolsó) durante 36 meses, sin tu ID de jugador ni tu nombre. No nos queda nada más.",
        "Lo que Google ha recogido para los anuncios está en Google; no se puede borrar desde el juego. Si eliminas el ID de publicidad en los ajustes de tu teléfono, deja de usarse para ti.",
      ],
    },
    {
      heading: "Servicios que usamos",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: la cuenta de jugador, su almacenamiento, nuestro código de servidor y las clasificaciones) y Google (Google Play, que instala y actualiza el juego y gestiona las compras; Google AdMob y el formulario de consentimiento de Google para los anuncios). Unity y Google pueden tratar datos fuera de tu país, también en Estados Unidos. No vendemos tus datos por dinero ni los compartimos con nadie más. Algunas leyes consideran los anuncios personalizados una venta o cesión de datos; puedes rechazarlo en Ajustes > Gestionar anuncios.",
      ],
    },
    {
      heading: "Base legal y tus derechos",
      paragraphs: [
        "Donde se aplica el RGPD o una ley similar: la cuenta de jugador y sus datos son necesarios para ofrecerte el Reto diario, el Torneo y la Liga que abres; la comprobación de las compras es necesaria para entregarte lo que has comprado; el control antitrampas y los registros de compra que se conservan tras una eliminación sirven al juego limpio y a la prevención del fraude; los anuncios pagan un juego gratuito. Donde la ley exige consentimiento para los anuncios personalizados o para el uso del ID de publicidad, eso solo ocurre con tu consentimiento, que puedes retirar en cualquier momento.",
        "Puedes preguntarnos si usamos tus datos, cómo y quién los ha recibido, pedir una copia, hacer que se corrijan o se eliminen, u oponerte a su uso, escribiendo a saturnwave.apps@gmail.com. También puedes reclamar ante tu autoridad de protección de datos.",
      ],
    },
    {
      heading: "Menores",
      paragraphs: [
        "El juego no está dirigido a menores de 13 años y no recogemos a sabiendas datos personales suyos. Si crees que un menor de 13 años nos ha dado datos, escríbenos y los eliminaremos. El juego solo pide a Google anuncios clasificados para el público general o PG (con supervisión de los padres).",
      ],
    },
    {
      heading: "Cambios",
      paragraphs: [
        "Si se añaden otros servicios al juego, esta política se actualizará antes de que lleguen y el juego pedirá el consentimiento necesario. La fecha de arriba indica el último cambio.",
      ],
    },
  ],
};
