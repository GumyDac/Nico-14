/* ============================================================
 *  🎮 PIXEL LOVE — CONFIG FILE
 * ============================================================
 *  ✏️  NON-DEVELOPERS: This is the ONLY file you need to edit!
 *      Change names, texts, image paths, and music here.
 *      After editing, just refresh the browser to see changes.
 * ============================================================ */

const CONFIG = {

  /* ----------------------------------------------------------
   *  SCREEN 1 — HOME / START SCREEN
   * ---------------------------------------------------------- */
  home_title: "Invitación a juegar",
  home_subtitle: "Algo solo para usted",
  start_button_text: "START",

  /* ----------------------------------------------------------
   *  SCREEN 2 — CHARACTER SELECTION
   * ---------------------------------------------------------- */
  character_select_title: "READY TO PLAY?",

  // Player 1 (Left character)
  player1_name: "Nina",
  player1_img: "./assets/nina.png",          // Replace with your image path

  // Player 2 (Right character)
  player2_name: "Jagger",
  player2_img: "./assets/Jagger.png",          // Replace with your image path

  /* ----------------------------------------------------------
   *  SCREEN 3 — ENVELOPE HUB
   * ---------------------------------------------------------- */
  envelope_title: "Escoge una carta",
  envelope_open_text: "Abrir",

  /* ----------------------------------------------------------
   *  SCREEN 4 — ENVELOPE 1: THE LOVE LETTER
   * ---------------------------------------------------------- */
  letter_title: "Carta para mi mosquita",
  letter_text: `Mi mosquita,

Mis ojos no son perfectos, tiemblan y se equivocan, muchas veces miran tarde o miran de más.

Pero cuando me miras, algo en mi se queda quieto y mi corazón late como si fuese a explotar

En tus ojos encuentro todo lo que busco, ya que en ellos habitan las estrellas.

No sé qué veas en mí, pero yo con estos ojos imperfectos, alcanzo a ver todo lo hermoso que hay en ti.

Puedo ver tu alma, tu bondad, tu ternura, tu inteligencia, tu sentido del humor, tu pasión, tu amor y el amor inmenso que te tengo.

Permíteme ver todo de ti y así encontraré la respuesta a cualquier cosa con solo mirarte.

Con cariño para ti,
Tu novio`,

  // Polaroid photo shown next to the letter
  letter_photo: "./assets/Us.png",   // Replace with your photo
  letter_photo_caption: "Us 💕",

  /* ----------------------------------------------------------
   *  SCREEN 5 — ENVELOPE 2: MEMORIES / PHOTO COLLAGE
   * ---------------------------------------------------------- */
  memories_title: "Mis recuerdos favoritos",
  memories_photos: [
    // Add as many photos as you want (4-6 recommended)
    { src: "./assets/recuerdo1.png", caption: "Nuestro primer dibujo" },
    { src: "./assets/recuerdo2.png", caption: "Distrito" },
    { src: "./assets/recuerdo3.png", caption: "El Match" },
    { src: "./assets/recuerdo4.png", caption: "Coincidencia" },
    { src: "./assets/recuerdo5.png", caption: "Fondo de pantalla" },
  ],

  /* ----------------------------------------------------------
   *  SCREEN 6 — ENVELOPE 3: MUSIC PLAYER
   * ---------------------------------------------------------- */
  music_album_art: "./assets/ImgToMusic.png",   // Square album artwork
  music_song_title: "U(You)",
  music_artist: "Kido",
  music_file: "./assets/KIDO3008 - U(You) (Lyric Video).mp3",             // Your audio file

  /* ----------------------------------------------------------
   *  SCREEN 7 — THE PROPOSAL
   * ---------------------------------------------------------- */
  proposal_text: "Do you want to be my valentine?",
  proposal_yes_text: "Si!",
  proposal_ofcourse_text: "Obvio que si!",

  // Set to true to show a "NO" button (leads to Game Over)
  proposal_show_no: false,
  proposal_no_text: "NO...",

  /* ----------------------------------------------------------
   *  SCREEN 8 — SUCCESS / HAPPY ENDING
   * ---------------------------------------------------------- */
  success_text: "Thx mi princesa",
  success_subtext: "Te amo mucho💕",

  /* ----------------------------------------------------------
   *  SCREEN 9 — GAME OVER (only if "NO" is enabled above)
   * ---------------------------------------------------------- */
  gameover_text: "GAME OVER",
  gameover_subtext: "ÑiquiÑiqui",
  gameover_play_again_text: "Quieres jugar otra vez?",
  gameover_no_text: "NO",
  gameover_secret_text: "Respuesta incorrecta, intenta de nuevo p",
};
