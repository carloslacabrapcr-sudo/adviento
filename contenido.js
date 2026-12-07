/* =========================================================
   CONTENIDO DEL CALENDARIO  —  solo tienes que tocar este archivo
   =========================================================

   · Fotos: van en la carpeta "fotos/". Puedes poner varias (carrusel)
     y, si quieres, un pie de foto:
       fotos: ["fotos/IMG_0192.jpg", { src: "fotos/IMG_0339.jpg", pie: "Nuestro primer viaje" }]

   · Texto: entre comillas invertidas `...`. Línea en blanco = párrafo nuevo.
     OJO: lo que está [entre corchetes] es para que lo personalices tú.

   · Regalo: la frase del regalo de ese día ("" si ese día no hay).
*/

const CONFIG = {
  paraQuien: "Para mi amor",          // frase de la portada
  firma: "Te quiero ❤",               // aparece al final de cada día
  anio: 2026,
  totalDias: 25,
  desbloquearTodo: false,              // true SOLO para probar (o abre la web con ?preview)
};

const DIAS = {
  1: {
    titulo: "Empieza la cuenta atrás",
    fotos: ["fotos/IMG_0878.jpg"],
    texto: `Hola, mi amor. Hoy empieza diciembre y con él este calendario que he hecho pensando en ti. Durante 25 días vas a poder abrir una cajita nueva: cada una trae una foto nuestra y unas palabras para ti, y alguna que otra traerá un regalo de verdad.

La idea es que cada mañana empiece con un recordatorio de lo mucho que te quiero. Ya lo sabes, pero nunca está de más repetirlo 25 veces seguidas.`,
    regalo: "",
  },
  2: {
    titulo: "Cómo empezó todo",
    fotos: ["fotos/IMG_0192.jpg"],
    texto: `¿Te acuerdas de cuando nos conocimos? Yo sí, con más detalle del que admitiría en voz alta. Me acuerdo de tu vestido de rayas que siempre te ponías, y de cómo venias hacia mí la primera vez que te ví, de cómo me sentí por el mero hecho de pasar una tarde contigo. Del buen rato que pasamos y como conectamos tan bien.

Si aquel día alguien me hubiera dicho que acabaría haciéndote un calendario de adviento, me habría reído. Y aquí estoy, me alegro mucho de que esto pasara.`,
    regalo: "",
  },
  3: {
    titulo: "Tu risa",
    fotos: ["fotos/IMG_4755.jpg"],
    texto: `Hay muchas cosas tuyas que me encantan, pero tu risa está en lo más alto de la lista. Esa que se te escapa cuando intentas ponerte seria, la que te dan mis chistes malos (aunque digas que no tienen gracia) y la que acaba contagiándome siempre.

Si pudiera guardar un sonido para escucharlo en los días grises, sería ese.`,
    regalo: "",
  },
  4: {
    titulo: "Las cosas pequeñas",
    fotos: ["fotos/IMG_0339.jpg"],
    texto: `Lo que más me enamora de ti está en los detalles. Los mensajes de buenos días, cómo me miras cuando crees que no me doy cuenta, que te acuerdes de cosas que te conté hace meses, cómo te acurrucas en el sofá, que veas mis galletas preferidas y me las compres solo para mí, los esfuerzos que haces por que muchas veces yo me encuentre bien. Esas cosas que haces por como eres, esas cosas que me encantan.

Son cosas que a lo mejor ni tú notas que haces. Yo sí. Todas. Y nunca dejes de hacerlas, me haces muy feliz.`,
    regalo: "",
  },
  5: {
    titulo: "Nuestros sitios",
    fotos: ["fotos/IMG_2548.jpg"],
    texto: `Hay sitios que ya no son solo sitios, son nuestros. Sobre todo, sitios de comida jaja. Sitios como el parque donde te pedí salir, la finca de tus abuelos, tu antiguo barrio, son sitios que, cada vez que paso por allí, o que alguien lo nombra, pienso en ti.

Me hace ilusión pensar en todos los sitios que todavía nos quedan por convertir en nuestros.`,
    regalo: "",
  },
  6: {
    titulo: "Lo que aprendo contigo",
    fotos: ["fotos/IMG_2411.jpg"],
    texto: `Contigo he aprendido cosas que no sabía que me faltaban. A tener más paciencia, a decir las cosas en vez de guardármelas, a disfrutar de los planes tranquilos a reírme de mí mismo, a desahogarme llorando en muchas ocasiones (soy un llorica, lo sé), a saber, lo bonito que es estar en pareja y lo bonito que es tenerte a ti como pareja.

No sé si te das cuenta, pero me haces mejor persona sin intentarlo. Solo siendo tú. Nunca dejes de serlo por favor.`,
    regalo: "",
  },
  7: {
    titulo: "Para los días malos",
    fotos: ["fotos/IMG_5344.jpg"],
    texto: `Hoy quiero hablarte de los días que no salen bien. Esos en los que estás cansada, agobiada o triste sin saber muy bien por qué.

Quiero que sepas que en esos días también estoy. No hace falta que me expliques nada ni que estés bien para mí. Me basta con que me dejes estar a tu lado. Para lo bueno ya sabes que me apunto; para lo malo, también. Y eso nunca cambiará.`,
    regalo: "",
  },
  8: {
    titulo: "Nuestra canción",
    fotos: ["fotos/IMG_0357.jpg"],
    texto: `Hay canciones que ya no puedo escuchar sin pensar en ti. “Ya no me acuerdo” de Estopa es la primera, aunque digas que no te gusta Estopa, cuando me salta cuando voy en el coche me acuerdo del momento en el que me lo dijiste, la puse y la cantamos juntos, juntarte a ti, mi persona favorita, con mi grupo favorito, me hace el hombre más feliz del mundo.

Hoy te propongo un plan: ponla, cierra los ojos un momento y piensa en nosotros. Yo estaré haciendo lo mismo.`,
    regalo: "",
  },
  9: {
    titulo: "Tus manías",
    fotos: ["fotos/IMG_7360.jpg"],
    texto: `Te voy a confesar algo: me encantan tus manías. El dejarlo todo impoluto, el cómo te colocas cuando nos vamos a la cama, el cómo tienen que estas las almohadas sí o sí. Cosas que a otra persona le parecerían raras y a mí me parecen lo más bonito del mundo.

Y esas caras que pones. Que no se te ocurra cambiar ninguna.`,
    regalo: "",
  },
  10: {
    titulo: "Cosas que quiero hacer contigo",
    fotos: ["fotos/IMG_2698.jpg"],
    texto: `Tengo una lista mental de cosas que quiero hacer contigo. Te dejo unas cuantas:

Viajar a cualquier país y perdernos sin mapa. Ver amanecer, aunque nos cueste madrugar. Cocinar algo complicado y que salga fatal. Una maratón de películas sin mirar el móvil. Jugar a un juego los dos juntos durante una tarde entera. Y muchas cosas más.

Y seguir apuntando cosas a la lista durante muchos años más.`,
    regalo: "",
  },
  11: {
    titulo: "Cuando no estás",
    fotos: ["fotos/IMG_4170.jpg"],
    texto: `Hay días en los que no podemos vernos y se me hacen eternos. Me pillo mirando el móvil esperando tu mensaje, o guardándome cosas para contártelas luego. Mandándote reels por Instagram y deseando que llegue el momento de vernos.

Lo bueno de echarte de menos es que me recuerda la suerte que tengo cuando estás. Y que cada reencuentro sabe mejor. Se que muchas veces soy un poco pesado, pero es porque no aguanto estar lejos de ti.`,
    regalo: "",
  },
  12: {
    titulo: "La casualidad",
    fotos: ["fotos/IMG_8058.jpg"],
    texto: `Muchas veces te lo he dicho, hay veces que me paro a pensar y digo, joder que casualidad del destino o de la vida, que nos hayamos cruzado en ese momento de nuestras vidas, si hubiera sido antes, o después quizá esto no hubiera funcionado, y de verdad que me pongo tan feliz cuando me doy cuenta de que ese cúmulo de casualidades nos han llevado a estar juntos, de verdad que es que no me lo creo.

Yo no soy mucho de creer en estas cosas, pero es que te paras a pensar y te das cuenta de que, alguien tiene que estar detrás de el regalo que fuiste para mí. Y por eso me doy cuenta de lo que tengo y de lo que me tengo que esforzar por no perderlo.`,
    regalo: "",
  },
  13: {
    titulo: "Planes de sofá",
    fotos: ["fotos/IMG_4723.jpg"],
    texto: `Puede que no lo parezca, pero uno de mis planes favoritos del mundo es no hacer nada contigo. Una manta, una serie, algo de picar y tú apoyada en mí. Y si se apunta el Paco, mejor. El hecho de estar juntos ya me convierte un mal día en uno bueno.

No necesito grandes planes cuando estoy contigo. Contigo hasta un domingo cualquiera se convierte en un buen día. Me encanta no hacer nada contigo.`,
    regalo: "",
  },
  14: {
    titulo: "Mi cumpleaños",
    fotos: ["fotos/IMG_0219.jpg"],
    texto: `Hoy es mi cumpleaños, y no por eso te iba a dejar sin notita del calendario de adviento.

Es un buen día para agradecerte que estes a mi lado siempre, independientemente de si es un día especial o un lunes cualquiera. Es un buen día para agradecerte lo que me cuidas. Y es un buen día para agradecerte lo feliz que me haces.

Y por esto y mucho más, quiero vivir todos y cada uno de los cumpleaños que me queden en mi vida junto a ti.

PD: De alguna manera habrá que celebrar mi cumple jaja.`,
    regalo: "Cenita en el Miyaki",
    vale: "sushi",
  },
  15: {
    titulo: "1 vuelta y media a tu lado",
    fotos: ["fotos/IMG_7233.jpg"],
    texto: `Hoy hacemos año y medio juntos, y al escribir esto, echo la vista atrás, y pienso que; hemos tenido nuestros problemas, más gordos de lo que quizá debieron ser, confusiones de las cuales estamos muy arrepentidos, y situaciones que no querríamos haber vivido, pero buscando el lado bueno a todo esto, creo que nos ha servido para sentar unas bases en la relación, y a convivir en pareja de otra manera, a otro ritmo, creo que si no hubieran existido todas esas situaciones de las que te hablo, no podríamos estar agusto el uno con el otro, nunca nos hubiéramos acabado poniendo de acuerdo para nada. Lo mejor de todo esto, es que hemos aprendido a cargar juntos con los problemas, porque por separado las cosas pesan más. Por esto seguimos juntos y seguimos tan unidos, porque nunca nos cansaremos el uno del otro, somos un gran equipo y una gran pareja, nos merecemos todo lo bueno que nos pase. Con todo y con eso, te amé, te amo, y te amaré, siempre juntos.

PD: Hoy te va a caer otro regalito durante el día jijiji.`,
    regalo: "",
    decoracion: "aniversario",
  },
  16: {
    titulo: "Aquel beso",
    fotos: ["fotos/IMG_4177.jpg"],
    texto: `Me acuerdo de nuestro primer beso. Dejándote en tu casa, yo en el coche, los dos con unos nervios de pena, y ese abrazo que me diste, con el que terminaste dando el paso, dándome un beso. Creo que no se me va a olvidar nunca.

Desde entonces ha habido muchos más, pero ese tiene algo especial: fue el principio de todo esto.`,
    regalo: "",
  },
  17: {
    titulo: "Nuestras tonterías",
    fotos: ["fotos/IMG_4023.jpg"],
    texto: `Tenemos un idioma propio que nadie más entiende. [Una broma interna, una palabra inventada, un mote]. Si alguien nos escuchara pensaría que estamos locos. Y probablemente tendría razón.

Me encanta que tengamos un mundo solo nuestro, lleno de tonterías que solo nos hacen gracia a nosotros. Como lo de este coche, que ya es uno más de la familia.`,
    regalo: "",
  },
  18: {
    titulo: "Gracias",
    fotos: ["fotos/IMG_2935.jpg"],
    texto: `Hoy solo quiero darte las gracias. Por tu paciencia conmigo, por escucharme, por apoyarme en lo que hago aunque a veces no lo entiendas del todo, por cuidarme y por quedarte.

Gracias por elegirme cada día. Yo también te elijo a ti.`,
    regalo: "",
  },
  19: {
    titulo: "Una carta para el futuro",
    fotos: ["fotos/IMG_0392.jpg"],
    texto: `Hoy te escribo pensando en dentro de unos años. Me imagino releyendo esto contigo [en nuestra casa, después de muchos viajes, con muchas más fotos juntos].

Si estás leyendo esto en el futuro: espero que sigamos riéndonos igual, que sigamos teniendo planes de sofá y que te siga queriendo como hoy. Seguro que más.`,
    regalo: "",
  },
  20: {
    titulo: "Cosas que no te digo",
    fotos: ["fotos/IMG_gato.jpg"],
    texto: `Hay cosas que pienso mucho y digo poco, así que hoy te las escribo. Que me encantas recién levantada y despeinada. Que me pongo nervioso cuando me miras fijamente. Que presumo de ti cuando no estás delante. Que a veces todavía no me creo que estés conmigo.

Ahora ya lo sabes. No te acostumbres, que me da vergüenza.`,
    regalo: "",
  },
  21: {
    titulo: "Lo que veo cuando te miro",
    fotos: ["fotos/IMG_8654.jpg"],
    texto: `Ojalá pudieras verte un momento como te veo yo. Verías a alguien preciosa, por dentro y por fuera, que se preocupa por los demás, que es más fuerte de lo que cree y que tiene una forma de mirar el mundo que me encanta. Verías a la persona a la que admiro, a la persona que quiero que admiren mis hijos, a la persona que me imagino viniendo al altar vestida de blanco el día de mi boda.

Cuando dudes de ti, vuelve a abrir este día. Eres muy fuerte, y vales mucho, que nunca nadie te haga pensar lo contrario.`,
    regalo: "",
  },
  22: {
    titulo: "Promesas",
    fotos: ["fotos/IMG_3585.jpg"],
    texto: `Hoy te quiero hacer unas promesas.

Prometo escucharte incluso cuando me hables de cosas que no entiendo. Prometo pedirte perdón cuando me equivoque. Prometo hacerte reír en los días malos. Prometo seguir sorprendiéndote. Y prometo no comerme lo último de la nevera sin preguntar (lo intentaré).`,
    regalo: "",
  },
  23: {
    titulo: "Casi Navidad",
    fotos: ["fotos/IMG_0788.jpg"],
    texto: `Ya casi estamos. Quedan dos cajitas y me da hasta pena que se acabe. Espero que estos días te hayan sacado alguna sonrisa, porque a mí prepararlos me ha hecho muy feliz.

Repasar todo lo que hemos vivido para hacer este calendario me ha servido para darme cuenta de algo que ya sabía: lo mejor de mi año has sido tú.`,
    regalo: "",
  },
  24: {
    titulo: "Nochebuena",
    fotos: ["fotos/IMG_8880.jpg"],
    texto: `Feliz Nochebuena, mi amor. Hoy es una noche para estar con la gente que más quieres, y tú estás la primera de mi lista. [Dónde la pasáis: juntos, cada uno con su familia…].

Esté donde esté esta noche, una parte de mí estará pensando en ti. Mañana se abre la última cajita. Pórtate bien, que viene Papá Noel.`,
    regalo: "",
  },
  25: {
    titulo: "Feliz Navidad",
    fotos: ["fotos/IMG_7233.jpg", "fotos/IMG_4177.jpg", "fotos/IMG_0339.jpg", "fotos/IMG_0192.jpg", "fotos/IMG_0357.jpg", "fotos/IMG_2698.jpg", "fotos/IMG_4723.jpg", "fotos/IMG_8058.jpg", "fotos/IMG_5344.jpg", "fotos/IMG_8654.jpg", "fotos/IMG_4755.jpg", "fotos/IMG_0878.jpg", "fotos/IMG_2411.jpg", "fotos/IMG_gato.jpg", "fotos/IMG_8880.jpg", "fotos/IMG_0219.jpg", "fotos/IMG_4170.jpg", "fotos/IMG_4023.jpg", "fotos/IMG_7360.jpg", "fotos/IMG_3585.jpg", "fotos/IMG_2548.jpg", "fotos/IMG_2935.jpg", "fotos/IMG_0392.jpg", "fotos/IMG_0788.jpg"],
    texto: `Feliz Navidad, mi vida. Hemos llegado al último día del calendario.

Durante 25 días he intentado contarte un poco de todo lo que siento por ti, y aun así me quedo corto. Me haces feliz de una forma muy sencilla y muy de verdad: estando, riéndote conmigo, queriéndome tal y como soy.

El calendario se acaba hoy, pero lo que siento no tiene fecha de caducidad. Gracias por este año a mi lado. Ojalá vengan muchas Navidades más contigo.

Te quiero muchísimo.`,
    regalo: "",
  },
};
