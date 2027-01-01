import type { PrivacyPolicy } from "../../policy";

export const es: PrivacyPolicy = {
  title: "Política de privacidad",
  updated: "1 de enero de 2027",
  intro:
    "Esta política explica qué hace con tus datos el juego Puzle del Museo, creado por SaturnWave. Se aplica a la versión actual del juego en Android y, cuando se publique allí, en iPhone y iPad.",
  sections: [
    {
      heading: "En resumen",
      paragraphs: [
        "El juego guarda tu partida en tu teléfono y, mientras el guardado en la nube está activado, una copia de tu progreso y tu cartera en una cuenta en los servidores de Unity Gaming Services. Las compras se hacen a través de Google Play o la App Store y las comprueba nuestro código de servidor en Unity. En Android, los anuncios los trae AdMob, un servicio de Google, y solo se abren cuando tú pides uno; para tener un anuncio listo, Google recibe, entre otras cosas, tu dirección IP y el identificador de publicidad de tu teléfono. Si lo permites, el juego envía a Aptabase estadísticas breves sin ningún identificador. El juego nunca te pide tu nombre, tu correo electrónico ni una contraseña.",
      ],
    },
    {
      heading: "Quién es el responsable",
      paragraphs: [
        "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canadá, es responsable de los datos que se describen aquí. Puedes escribirnos a saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Qué se queda en tu teléfono",
      paragraphs: [
        "El juego guarda en tu teléfono tu progreso, tu cartera (monedas, vidas y potenciadores, incluidas las monedas que compraste), tus ajustes y los registros de los intentos de nivel que juegas.",
        "El registro de un intento contiene el número del nivel, los movimientos, el resultado y los potenciadores usados. No contiene ningún nombre ni nada sobre tu teléfono, solo un identificador aleatorio que el juego dio a este teléfono. Los registros de intentos nunca salen del teléfono.",
      ],
    },
    {
      heading: "El guardado en la nube y tu cuenta de jugador",
      paragraphs: [
        "El juego te crea una cuenta de jugador invisible. No pide nombre, correo electrónico ni contraseña; un identificador de jugador aleatorio identifica la cuenta. Tu progreso, tu cartera y la lista de tus compras se guardan en esa cuenta, en los servidores de Unity Gaming Services, que Unity Technologies gestiona en nuestro nombre.",
        "Sin internet el juego funciona igual; la partida se sincroniza cuando vuelves a tener conexión. Tus ajustes, tu decisión sobre las estadísticas y los registros de tus intentos no forman parte del guardado en la nube. Puedes desactivarlo con el interruptor Guardado en la nube, en Ajustes > Cuenta y guardado en la nube; entonces el juego no se conecta a ninguna cuenta y no sincroniza nada.",
      ],
    },
    {
      heading: "Google Play Games y Game Center",
      paragraphs: [
        "Si Google Play Games (Game Center en iPhone y iPad) está activado en tu teléfono, tu cuenta se puede vincular a él para que tu partida vuelva en un teléfono nuevo. Para ello, Google o Apple confirman a Unity tu identificador de jugador en este juego; tu nombre, tu correo electrónico y tu lista de amigos nunca llegan al juego.",
      ],
    },
    {
      heading: "Compras",
      paragraphs: [
        "Las compras las hacen Google Play o la App Store; los datos de tu tarjeta y de pago nunca llegan al juego ni a nosotros.",
        "Para saber si una compra es real, el juego envía el registro de compra que dio la tienda de apps (el producto, el número de pedido y el registro firmado de esa tienda) a nuestro código de servidor en Unity. El servidor lo consulta con Google Play o Apple y guarda el resultado en tu cuenta. Las compras reembolsadas se marcan en esa lista. Para evitar fraudes, se guarda un rastro anónimo de tus compras durante 36 meses, también después de que borres tus datos.",
      ],
    },
    {
      heading: "Anuncios",
      paragraphs: [
        "En Android, el juego muestra anuncios de AdMob, un servicio de Google; las versiones publicadas antes de 2027 no muestran ninguno. Un anuncio solo se abre cuando tú lo pides, para conseguir movimientos extra o monedas, y el juego funciona igual si nunca ves ninguno. En iPhone y iPad el juego no muestra anuncios.",
        "Para que haya un anuncio listo cuando lo pidas, el juego solicita uno a Google cuando empiezas un nivel y cuando abres la tienda del juego. Google recibe entonces tu dirección IP (que puede indicar tu ubicación aproximada), el identificador de publicidad de tu teléfono, el identificador que Google da a nuestros juegos en este teléfono, datos de tu teléfono y del juego, la apertura del juego, tus toques y los anuncios que ves, y datos de diagnóstico sobre cómo funciona la app. Google los usa para mostrar y medir anuncios, para evitar fraudes y, donde está permitido, para elegir anuncios según tus intereses. Cómo usa Google los datos de apps como esta: https://policies.google.com/technologies/partner-sites",
        "Tú decides si los anuncios se eligen según tus intereses. En el Espacio Económico Europeo, el Reino Unido y Suiza, el formulario de Google te lo pregunta antes de cargar ningún anuncio; Ajustes > Opciones de anuncios lo abre de nuevo. En los estados de EE.\u00a0UU. cuya ley te da derecho a rechazar los anuncios personalizados, Ajustes > Opciones de anuncios abre el formulario de Google previsto para ello. En cada inicio, el juego pregunta a Google si hace falta el formulario en el lugar donde estás; con esa pregunta, Google recibe tu dirección IP y datos de tu teléfono y del juego, pero no el identificador de publicidad. En Turquía y Canadá, y cuando no se conoce tu país, los anuncios personalizados están desactivados hasta que los actives en Ajustes; en los demás países empiezan activados, y puedes desactivarlos en Ajustes cuando quieras. Google Play le dice al juego el país de tu cuenta; el juego no lo envía a ninguna parte. Puedes restablecer o eliminar el identificador de publicidad en los ajustes de tu teléfono.",
      ],
    },
    {
      heading: "Qué recibe Unity",
      paragraphs: [
        "La biblioteca de compras del juego es de Unity. En cada intento de compra, Unity recibe el producto, el precio, el recibo de la tienda de apps, el modelo y el idioma de tu teléfono y, en iPhone y iPad, el identificador de app que Apple da a tu dispositivo; Unity los usa para sus registros financieros, sus obligaciones legales y para evitar fraudes.",
        "Mientras el guardado en la nube está activado, la misma biblioteca pide a Unity sus ajustes cuando el juego se conecta a Unity (con el identificador que Unity da a esta instalación y la versión del juego) y, en cada inicio de sesión en tu cuenta, envía a Unity un aviso de inicio de sesión: tu código de jugador, los identificadores que Unity da a esta instalación, el modelo de tu teléfono, la versión del sistema, el idioma y la configuración regional, el tamaño del almacenamiento y la hora en que se encendió el teléfono, la versión del juego, cuándo se instaló y si vino de una tienda de apps. No se envía ningún identificador de publicidad. Estos envíos no se pueden desactivar; con el guardado en la nube desactivado, solo se envía lo que acompaña a los intentos de compra. A lo que Unity hace con estos datos se le aplica la política de privacidad de Unity: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Estadísticas del juego (solo si las permites)",
      paragraphs: [
        "El juego te pregunta una vez si puede contar cómo se juega. Si lo permites, envía a Aptabase, un servicio de análisis, notas breves: la apertura del juego, el nivel que juegas, si ganaste y cuántos movimientos quedaban, el cuadro y la sala que completaste, la apertura de la tienda del juego y lo que compraste en ella (sin datos de pago). Cada nota lleva su hora y un número aleatorio solo de esa sesión, junto con la versión del juego y el sistema operativo y el idioma de tu teléfono. Aptabase las cuenta en la Unión Europea; a partir de la dirección IP de tu conexión deduce tu ubicación aproximada (país y región), y no guarda tu dirección IP.",
        "Las notas no contienen nombre, correo electrónico, identificador de publicidad ni ningún identificador que reconozca tu teléfono, y nunca se usan para publicidad. Si dices que no, el juego funciona igual. Puedes cambiar tu decisión cuando quieras con el interruptor Estadísticas del juego, en Ajustes.",
      ],
    },
    {
      heading: "Copias de seguridad, reinstalación y teléfonos nuevos",
      paragraphs: [
        "Si la copia de seguridad de tu teléfono está activada, Android puede incluir los archivos del juego y la sesión de tu cuenta del juego en su propia copia, en tu cuenta de Google. Esa copia se rige por las condiciones de Google.",
        "Si desinstalas y reinstalas el juego o cambias de teléfono, tu progreso y tus monedas solo vuelven de dos maneras: desde tu guardado en la nube si tu cuenta está vinculada a Google Play Games o Game Center y, si no, desde la copia de seguridad de tu teléfono (si está activada y se ha hecho una). Sin ninguna de las dos, el juego empieza de nuevo y la partida anterior no se puede encontrar. Los reembolsos se piden a Google Play o a Apple.",
      ],
    },
    {
      heading: "Borrar tus datos",
      paragraphs: [
        "En el juego: Ajustes > Cuenta y guardado en la nube > Borrar mis datos elimina al momento tu cuenta y tu partida en la nube; tú eliges si borras también el progreso del teléfono. Los registros de intentos se pueden borrar en Ajustes > Privacidad y datos. Al desinstalar el juego se borran del teléfono todos sus datos.",
        "Si ya no tienes el juego, escribe a saturnwave.apps@gmail.com con tu código de jugador (aparece en Ajustes > Cuenta y guardado en la nube) y borraremos tu cuenta y tu guardado en la nube. Solo se conserva, durante 36 meses, el rastro anónimo de compras descrito arriba.",
        "Lo que Google recibió para los anuncios lo conserva Google según su propia política. Puedes restablecer o eliminar el identificador de publicidad de tu teléfono en los ajustes del teléfono.",
      ],
    },
    {
      heading: "Servicios que usamos",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: la cuenta de jugador, el guardado en la nube, los ajustes y nuestro código de servidor; la biblioteca de compras), Google (Google Play, Google Play Games, AdMob para los anuncios en Android), Apple (App Store, Game Center) y Aptabase (estadísticas del juego, solo con tu permiso). Unity, Google y las tiendas de apps pueden tratar datos fuera de tu país, también en Estados Unidos; Aptabase trata las estadísticas en la Unión Europea. No vendemos tus datos por dinero. Algunas leyes, como las de algunos estados de EE.\u00a0UU., también consideran que transmitir un identificador de publicidad para anuncios personalizados es vender o compartir datos; puedes desactivar los anuncios personalizados como se describe en el apartado Anuncios. No compartimos tus datos con nadie más.",
      ],
    },
    {
      heading: "Base jurídica y tus derechos",
      paragraphs: [
        "Donde se aplica el RGPD o una ley similar: la cuenta de jugador, el guardado en la nube y la comprobación de las compras son necesarios para ofrecerte el juego que pediste; el rastro anónimo de compras sirve para prevenir el fraude y cumplir nuestras obligaciones legales; las estadísticas del juego solo se envían con tu consentimiento, que puedes retirar en cualquier momento.",
        "Anuncios: en el Espacio Económico Europeo, el Reino Unido y Suiza, los anuncios solo se solicitan después de que elijas en el formulario de Google. Los anuncios personalizados se muestran allí, en Turquía y en Canadá solo con tu consentimiento, que puedes retirar en cualquier momento. Los demás anuncios se basan en nuestro interés legítimo de mantener el juego gratuito.",
        "Puedes pedirnos una copia de tus datos, pedir que los corrijamos o los borremos, u oponerte a su uso, escribiendo a saturnwave.apps@gmail.com. También puedes presentar una reclamación ante tu autoridad de protección de datos.",
      ],
    },
    {
      heading: "Menores",
      paragraphs: [
        "El juego no está dirigido a menores de 13 años y no recogemos a sabiendas datos personales de ellos. Si crees que un menor de 13 años nos ha dado datos, escríbenos y los borraremos. El juego solo solicita a Google anuncios con una clasificación máxima de PG (se recomienda la supervisión de los padres).",
      ],
    },
    {
      heading: "Cambios",
      paragraphs: [
        "Si se añaden otros servicios al juego, esta política se actualizará antes de que lleguen, y el juego pedirá los consentimientos que necesiten. La fecha de arriba indica el último cambio.",
      ],
    },
  ],
};
