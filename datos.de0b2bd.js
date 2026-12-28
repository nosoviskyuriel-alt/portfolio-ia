/* Proyectos: textos, prompts, videos e imágenes */

const PROYECTOS = [
 {
  "id": "autos",
  "tab": "Autos",
  "titulo": "Honda Civic",
  "motor": "Nano Banana para las imágenes y Higgsfield Genjutsu para los videos",
  "texto": [
   "Dos videos de un auto real, hechos a partir de fotos.",
   "Acá está el resultado y, hacia la derecha, cómo llegué: las imágenes que generé y las fotos de las que partí."
  ],
  "bloques": [
   {
    "titulo": "El resultado",
    "texto": "Dos videos hechos con motion transfer. Elegí videos que me gustaban: queda el movimiento de cámara del original y cambia el auto.",
    "forma": "dos videos",
    "piezas": [
     {
      "video": "civic-estudio",
      "w": 720,
      "h": 1280,
      "alt": "El Civic en un estudio oscuro, se encienden los faros",
      "nombre": "Estudio"
     },
     {
      "video": "civic-noche",
      "w": 720,
      "h": 1280,
      "alt": "La cámara vuela alrededor del Civic en un estacionamiento de noche",
      "nombre": "Estacionamiento de noche"
     }
    ]
   },
   {
    "titulo": "Las imágenes que usé para los videos",
    "forma": "dos",
    "piezas": [
     {
      "foto": "civic-tres-cuartos",
      "w": 1600,
      "h": 1195,
      "alt": "Honda Civic rojo en tres cuartos dentro de un estudio gris",
      "nombre": "Tres cuartos",
      "prompt": "Studio product photograph of the red 1990s Honda Civic Si hatchback from @image1, front three-quarter view from the driver side, same angle as @image1. The car is parked and completely still on a seamless light grey studio cyclorama with a smooth, slightly reflective floor. Soft, even studio lighting from a large overhead softbox, gentle reflections along the body, soft contact shadow under the car.\n\nKeep the car exactly as in @image1: deep red paint, black side moldings with VTEC lettering, sunroof, black rear spoiler, round fog lights, orange tow strap on the front grille, black five-spoke wheels with sharp detail. Preserve every sign of use exactly as in @image1: paint chips and scuffs on the front bumper, small dents, scratches and faded paint areas. Do not repaint, polish or restore the car; it must look like the same used track car, only photographed in a studio. No license plate, no race number stickers, no driver, no people, no text, no watermarks. Camera at headlight height, realistic automotive studio photography, sharp focus on the whole car.",
      "refs": "Imagen 1: una foto real del auto."
     },
     {
      "foto": "civic-frente",
      "w": 1600,
      "h": 1195,
      "alt": "Honda Civic rojo visto de frente en estudio",
      "nombre": "Frente",
      "prompt": "Studio product photograph of the exact red 1990s Honda Civic Si hatchback from @image1, seen straight from the front, perfectly centered and symmetrical, using @image2 as reference for the front design. Same seamless light grey studio cyclorama, same soft overhead lighting and slightly reflective floor as @image1. Keep every detail of the car identical to @image1: paint, headlights, round fog lights, orange tow strap on the grille, black five-spoke wheels. Preserve every sign of use visible in @image1 and @image2: paint chips and scuffs on the front bumper, small dents, scratches and faded paint areas. Do not repaint, polish or restore the car. No license plate, no race number stickers, no driver, no people, no text, no watermarks. Camera at headlight height, realistic automotive studio photography.",
      "refs": "Imagen 1: la imagen de tres cuartos. Imagen 2: una foto real del frente."
     },
     {
      "foto": "civic-llanta",
      "w": 1600,
      "h": 1195,
      "alt": "Primer plano de la llanta negra de cinco rayos con marcas de uso",
      "nombre": "Llanta",
      "prompt": "Extreme close-up studio detail photograph of the front wheel of the exact red 1990s Honda Civic Si hatchback from @image2. The wheel fills the entire frame, shot straight on and perfectly centered at hub height, showing only the wheel and the tire, with just a thin edge of the red fender arch visible at the top of the frame.\n\nKeep the wheel exactly as in @image1: black five-spoke wheel with the same spoke shape and thickness, same center hub, lug nuts and valve stem, mounted on a performance tire with the same sidewall profile. The wheel is perfectly still and razor sharp, with no motion blur. Preserve every sign of use visible in @image1: brake dust, small scuffs and wear on the black finish, and wear on the tire rubber. Do not polish, repaint or restore the wheel.\n\nSoft, even studio lighting as in @image2, with gentle highlights on the edges of the spokes revealing their shape and the texture of the finish. Dark, softly lit brake area behind the spokes. No text, no watermarks, no people. Macro automotive product photography, sharp focus across the whole wheel.",
      "refs": "Imagen 1: una foto real del auto. Imagen 2: la imagen de tres cuartos."
     },
     {
      "foto": "civic-interior",
      "w": 1600,
      "h": 1195,
      "alt": "Interior del Honda Civic visto por la puerta abierta",
      "nombre": "Interior",
      "prompt": "Studio interior photograph of the red 1990s Honda Civic Si hatchback from @image2, seen through the open driver door, same camera angle and framing as @image1. The car is parked inside the same seamless light grey studio as @image2, with soft, even studio light coming in through the windshield, side windows and sunroof, so the cabin is clean and evenly lit with no harsh sun glare.\n\nKeep the interior exactly as in @image1: black suede OMP deep-dish steering wheel with a yellow center stripe on top and quick release hub, black dashboard with the grey center console panel and analog gauges, aluminum shift knob with black leather boot, black racing bucket seat with white stitching and harness straps, original grey fabric passenger seat, patterned door panels and black floor carpet. The door frame and door edges show the same deep red paint as @image2.\n\nPreserve every sign of use from @image1: worn and faded carpet, scuffs on the plastics, worn seat fabric and the overall used track car feel. Do not restore or make it look new. Remove only the loose objects: no coffee cup, no loose cables, no clothes or cloth on the passenger seat. No people, no text, no watermarks. Realistic automotive studio photography, sharp focus across the whole cabin.",
      "refs": "Imagen 1: una foto real del interior. Imagen 2: la imagen de tres cuartos."
     }
    ],
    "texto": "Las generé en estudio, manteniendo los golpes y la pintura gastada para que siguiera siendo el mismo auto."
   },
   {
    "titulo": "Algunas de las fotos de donde salió todo",
    "forma": "dos",
    "credito": "Fotos de Ger Murrone para Track Turismo Argentina.",
    "piezas": [
     {
      "foto": "civic-pista-1",
      "w": 1400,
      "h": 933,
      "alt": "El Civic rojo en la pista, en tres cuartos"
     },
     {
      "foto": "civic-pista-2",
      "w": 1400,
      "h": 933,
      "alt": "El Civic rojo en la pista, de costado"
     }
    ],
    "texto": "El auto real, en una pista."
   }
  ]
 },
 {
  "id": "serie",
  "tab": "Serie animada",
  "titulo": "El Mundo de Oli",
  "motor": "GPT Image para las imágenes y Seedance 2.5 para los videos",
  "texto": [
   "Una serie infantil animada que estoy creando. Todavía no se lanzó, así que por ahora va solo un adelanto.",
   "Es un proyecto grande, con muchos capítulos. Por eso creé elementos dentro de Higgsfield: ahí están los distintos personajes y las locaciones, y me ayudan a mantener la consistencia video a video."
  ],
  "bloques": [
   {
    "piezas": [
     {
      "video": "oli-adelanto",
      "w": 854,
      "h": 480,
      "alt": "Cuatro personajes animados se lavan las manos con mucha espuma"
     }
    ],
    "titulo": "El adelanto"
   },
   {
    "piezas": [
     {
      "foto": "oli-don-bigote",
      "w": 2200,
      "h": 765,
      "alt": "Don Bigote de frente, de tres cuartos, de espaldas y en primer plano"
     }
    ],
    "titulo": "Elementos de personajes",
    "texto": "Cada personaje tiene su hoja, con todas las vistas y el detalle de la cara. Este es Don Bigote."
   },
   {
    "titulo": "Elementos de locaciones",
    "texto": "Con las locaciones hice lo mismo. Este es el estudio visto desde los cuatro lados, para que sea el mismo lugar desde cualquier cámara.",
    "forma": "dos",
    "piezas": [
     {
      "foto": "oli-estudio-frente",
      "w": 1400,
      "h": 788,
      "alt": "El estudio de El Mundo de Oli, de frente"
     },
     {
      "foto": "oli-estudio-contraplano",
      "w": 1400,
      "h": 788,
      "alt": "El estudio de El Mundo de Oli, desde el lado opuesto"
     },
     {
      "foto": "oli-estudio-izquierda",
      "w": 1400,
      "h": 788,
      "alt": "El estudio de El Mundo de Oli, lateral izquierdo"
     },
     {
      "foto": "oli-estudio-derecha",
      "w": 1400,
      "h": 788,
      "alt": "El estudio de El Mundo de Oli, lateral derecho"
     }
    ]
   }
  ]
 },
 {
  "id": "diversion",
  "tab": "Para divertirme",
  "titulo": "Para divertirme",
  "motor": "Higgsfield Genjutsu",
  "texto": [
   "Estos videos no son para ningún cliente. Los hice para probar nuevos motores y modelos.",
   "No los generé de cero: elegí un video que me gustó y le cambié cosas con motion transfer, como la persona o la locación. El movimiento es el del original."
  ],
  "bloques": [
   {
    "forma": "tres",
    "piezas": [
     {
      "video": "gato",
      "w": 720,
      "h": 1280,
      "alt": "Un gato blanco gigante camina entre edificios"
     },
     {
      "video": "billetes",
      "w": 480,
      "h": 854,
      "alt": "Un hombre juega con fajos de billetes"
     },
     {
      "video": "campera",
      "w": 480,
      "h": 854,
      "alt": "Una mujer con campera polar filmada con gran angular"
     }
    ]
   }
  ]
 },
 {
  "id": "producto",
  "tab": "Producto",
  "titulo": "Calzado de seguridad",
  "motor": "Seedance 2.5",
  "texto": [
   "Videos de producto para publicar una bota en Mercado Libre.",
   "Los generé de cero a partir de dos fotos: una del costado y otra de la suela."
  ],
  "bloques": [
   {
    "piezas": [
     {
      "video": "bota-giro",
      "w": 1280,
      "h": 720,
      "alt": "La bota gira y se ven los cordones, la etiqueta y la suela",
      "nombre": "Vuelta completa y detalles",
      "prompt": "@image1 defines the boot: a black leather ankle work boot with grey contrast stitching, black and white speckled round laces, a light grey padded collar lining, a small yellow \"ARSEG\" label on the side panel, and a thick black lug sole. Full-preserve: keep the exact shape, leather finish, stitching pattern, lace color, label placement and sole profile. Do not take the background from this image.\n@image2 defines only the underside of the same boot: the chevron lug tread pattern, the ribbed heel-to-arch section and the molded text area. Partial-preserve: keep the tread geometry and layout. Do not use the hand, the sleeve, the brick wall or the grey board from this image. Both images show one single boot; the output must contain only one boot throughout.\n\nPremium e-commerce product video. A single black leather work boot sits on a pure seamless white background with a soft, diffused contact shadow beneath it. No props, no people, no hands, no text overlays.\n\n0-3 seconds: Medium shot, three-quarter front view matching the angle of @image1. The camera pushes in slowly while the boot rotates gently clockwise on an invisible turntable. End state: the boot shows its outer side profile, label clearly visible.\n\n3-7 seconds: Smooth macro detail pass. The camera glides close along the lacing, showing the speckled laces crossing through the eyelets, then drifts across the double grey stitching on the side panel and the yellow label, and finally rises to the padded grey collar lining. Shallow depth of field, leather grain and stitch texture crisp and tactile. End state: close-up of the collar and top eyelets.\n\n7-10 seconds: The boot tilts back and lifts slightly off the surface, rotating to reveal its underside. The camera holds on the sole as defined by @image2, showing the deep chevron lug tread clean and sharp. End state: sole facing the camera, centered.\n\n10-12 seconds: The boot settles back down onto the white surface in the hero three-quarter angle of @image1. The camera eases into a slow, steady final hold. End state: full boot centered in frame, still, with its soft shadow.\n\nThe visuals feature bright, even studio softbox lighting, clean high-key white, true-to-life black leather with subtle specular highlights along the toe and heel, accurate color, sharp focus, commercial catalog quality.\nUse slow, smooth, stabilized camera moves with gentle easing, no shake, no fast cuts.\nAudio includes a quiet studio room tone and a soft leather creak as the boot rotates <soft leather creak>, a light thud when it settles back down <soft thud on surface>. No music. No dialogue. No subtitles."
     }
    ],
    "titulo": "El resultado"
   },
   {
    "forma": "solo",
    "piezas": [
     {
      "video": "bota-flota",
      "w": 720,
      "h": 1280,
      "alt": "La bota se eleva, gira en el aire y vuelve a apoyarse",
      "nombre": "La bota que levita",
      "prompt": "@image1 defines the boot: a black leather ankle work boot with grey contrast stitching, black and white speckled round laces, a light grey padded collar lining, a small yellow \"ARSEG\" label on the side panel, and a thick black lug sole. Full-preserve: keep the exact shape, leather finish, stitching pattern, lace color, label placement and sole profile. Do not take the background from this image.\n@image2 defines only the underside of the same boot: the chevron lug tread pattern and the ribbed heel-to-arch section, visible when the boot is raised. Partial-preserve: keep the tread geometry. Do not use the hand, the sleeve, the brick wall or the grey board from this image. Both images show one single boot; the output must contain only one boot throughout.\n\nPremium e-commerce product video. A single black leather work boot on a pure seamless white background with a soft, diffused contact shadow beneath it. The boot fills most of the frame width and sits in the lower half of the frame, with clean empty white space above it for the lift. No props, no people, no hands, no strings, no supports, no text overlays.\n\n0-3 seconds: Three-quarter front view matching the angle of @image1. The boot rests on the white surface, then begins to levitate smoothly and slowly upward, as if weightless. Its shadow stays on the floor and grows softer and smaller as the boot rises. End state: the boot floats at the center of the frame, level and stable.\n\n3-9 seconds: The boot hovers in mid-air with a very subtle floating bob and performs one complete, smooth 360-degree rotation around its vertical axis at a slow, constant speed, showing the outer side, the heel, the inner side and the toe in turn. The tread of the sole is visible from below as defined by @image2. The camera stays still, the boot stays centered. End state: the boot completes the full turn and returns to the three-quarter front angle of @image1, still floating.\n\n9-12 seconds: The boot descends gently and lands softly back on the white surface in the lower half of the frame, its shadow sharpening as it touches down. The camera eases into a slow, steady final hold. End state: full boot resting still, with its soft contact shadow.\n\nThe visuals feature bright, even studio softbox lighting, clean high-key white, true-to-life black leather with subtle specular highlights along the toe and heel, accurate color, sharp focus, commercial catalog quality.\nUse a locked-off, stabilized camera with gentle easing, no shake, no cuts.\nAudio includes (soft, modern, upbeat electronic background music at low volume), a soft airy whoosh as the boot lifts <soft airy whoosh>, and a light thud when it lands <soft thud on surface>. No dialogue. No subtitles."
     }
    ]
   },
   {
    "titulo": "Las fotos que usé",
    "texto": "La imagen 1 define la bota entera. De la imagen 2 tomé solo el dibujo de la suela.",
    "forma": "dos fotos",
    "piezas": [
     {
      "foto": "bota-foto-costado",
      "w": 1400,
      "h": 1050,
      "alt": "Foto de la bota de costado sobre fondo blanco",
      "nombre": "Imagen 1"
     },
     {
      "foto": "bota-foto-suela",
      "w": 960,
      "h": 1280,
      "alt": "Foto de la suela sostenida con una mano",
      "nombre": "Imagen 2"
     }
    ]
   }
  ]
 },
 {
  "id": "publicidad",
  "tab": "Reels para redes",
  "titulo": "Odonto Kids",
  "motor": "Seedance 2.5",
  "texto": [
   "Reel animado para las redes sociales de Odonto Kids, una clínica de ortodoncia infantil.",
   "Una sola sonrisa cuenta el tratamiento. Al principio el paso del tiempo era un calendario, pero los números salían deformados, así que lo cambié por un reloj con puntos de colores.",
   "Lo generé en dos partes y después las uní en edición, con el logo al principio y al final."
  ],
  "bloques": [
   {
    "forma": "solo",
    "piezas": [
     {
      "video": "odonto",
      "w": 720,
      "h": 1280,
      "alt": "Una sonrisa animada recibe brackets, los dientes se acomodan mientras gira un reloj y al final aparece el logo",
      "nombre": "Reel completo, 24 segundos",
      "prompt": "PART 1\n\n[Generation Goal]\nGenerate a cheerful 3D animated commercial for Odonto Kids, an orthodontics clinic, in the cartoon style of @image1. It starts directly on the crooked teeth of @image1 and shows the orthodontic treatment step by step: the crooked teeth, braces being placed, and the teeth gradually moving into alignment over time, until they are almost straight. The teeth are crooked from the very first frame. The same smile and the same set of teeth throughout.\n\n[Visual Style]\nStylized 3D cartoon animation exactly matching @image1, like a friendly educational dental animation: glossy, rounded cartoon teeth, warm bright lighting, clean and colorful. Every tooth is exactly the same full natural size at every moment; teeth only change position and angle, never size. Bouncy, playful motion design with soft overshoot. Bright whites with small accents of red, green, yellow and light blue. No photorealistic textures.\n\n[Stage 1 | 0-3.5 seconds | The beginning]\nPrimary event: the smile grows a little wider in a cheerful way, very slow push-in. Every tooth stays completely still, in the exact crooked position it has in @image1.\nNarrator says: {Cada sonrisa tiene su propia historia.}\n\n[Stage 2 | 3.5-7 seconds | The process begins]\nPrimary event: a rounded cartoon hand in a light blue medical glove enters from frame right holding small rounded dental tweezers and places tiny shiny silver brackets on the teeth one by one, each one landing with a quick, bouncy pop. Then a thin silver archwire springs across and clicks playfully into all the brackets, following the uneven line of the crooked teeth. The teeth stay crooked and still while the braces go on.\nNarrator says: {Un pequeño paso a la vez.}\n\n[Stage 3 | 7-12 seconds | The passing of time, the teeth move into place]\nPrimary event, the clock entrance: a small, round cartoon wall clock with a light blue rim drops in fast into the top center of the frame, above the teeth, lands with an elastic bounce, wobbles left and right and settles. Its white dial has no numbers, no letters and no text at all: only twelve small round dots around the edge in red, green, yellow and light blue, and two rounded hands.\nPrimary event, the correction: the clock hands start spinning faster and faster, showing time flying by. With every turn of the hands, the teeth visibly move into alignment one step at a time, guided by the archwire.\nNarrator says: {Y mientras tanto, el tiempo hace su parte.}\n\nPART 2\n\n[Stage 1 | 0-3 seconds | One more step]\nInitial state: the video begins naturally from the first frame defined by @image3: the smile with brackets and a silver archwire, with the teeth exactly as shown there.\nPrimary event: one more clear step of correction. Pulled gently by the archwire, every tooth that is still out of line in @image3 slowly turns and slides into place, each one settling into the row with a tiny soft bounce and a small sparkle, until the whole row is perfectly straight and even.\n\n[Stage 2 | 3-6 seconds | Taking the braces off]\nPrimary event: a chunky, rounded cartoon hand in a light blue glove enters from frame right holding a small, rounded, friendly cartoon dental tool and gently lifts away the archwire and the brackets one by one, moving along the curve of the smile; the brackets float off and fade like little bubbles. The teeth stay perfectly still and perfectly straight while the braces come off. As the last bracket leaves, a twinkling sparkle sweeps across the teeth.\nNarrator says, with growing joy: {¡Y llega el momento de sonreír!}\n\n[Stage 3 | 6-10 seconds | The result]\nPrimary event: the camera moves smoothly from the opening angle to a frontal extreme close-up, and as it arrives the smile breaks into a spontaneous, happy giggle with an elastic, bouncy squash.\nNarrator says, warmly: {Tu sonrisa merece todo el cuidado del mundo.}\n\n[Outro | 10-14 seconds | Logo closing]\nPrimary event: a soft white light sweep crosses the frame from left to right, wiping the smile away and revealing the light blue gradient background from @image1 with its drifting white waves. The Odonto Kids logo from @image1 settles into the center: \"Odonto\" glides into place, then the \"Kids\" letters bounce in one by one and give one final small playful wiggle.\nNarrator says, happily: {Odonto Kids.}",
      "refs": "Las etapas principales de los dos prompts. En la parte 1, la imagen 1 es la sonrisa con los dientes torcidos. En la parte 2, la imagen 1 es el logo y la imagen 3 es el cuadro donde arranca."
     }
    ]
   }
  ]
 }
];
