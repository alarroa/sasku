// Estonian translations
export const et = {
  // Meta
  meta: {
    title: 'Sasku'
  },

  // Suit names
  suits: {
    clubs: 'Risti',
    spades: 'Poti',
    hearts: 'Ärtu',
    diamonds: 'Ruutu'
  },

  // Player names — seat-based so every viewer sees the same name for the same player
  players: {
    you: 'Sina',
    seatNames: ['Mängija 1', 'Mängija 2', 'Mängija 3', 'Mängija 4']
  },

  // Deal choice
  dealChoice: {
    title: 'Kuidas jagada kaarte?',
    tostan: 'Tõstan',
    tostanDesc: 'Tavaline jagamine',
    pimeRuutu: 'Pime',
    pimeRuutuDesc: 'Ruutu trumbiks ilma kaarte nägemata (+2 punkti boonust)',
    valida: 'Anna valida',
    validaDesc: 'Vali endale kaardipakk',
    choosePack: 'Vali kaardipakk:',
    packChooserTurn: (name) => `${name} valib pakki…`
  },

  // Game phases
  bidding: {
    yourBid: 'Karju',
    pass: 'Pass',
    omale: 'Omale',
    chooseTrump: 'Vali trump:',
    ruutuButton: 'Ruutu',
    exchangePicture: 'Anna pilti',
    selectCardToReceive: 'Vali kaart, mida soovid saada:',
    partnerOffersPicture: 'Paariline annab sulle pildi',
    selectCardToGive: 'Vali kaart, mida talle vastu annad',
  },

  // Scoring
  scoring: {
    gameStatus: 'Mänguseis',
    ourTeam: 'Meie',
    theirTeam: 'Teie',
    trickPoints: 'Punkte:',
    trickPointsLabel: 'punkti',
    nextRound: 'Järgmine voor',
    roundOver: 'Voor läbi!',
    roundWinner: 'Vooru võitja: {winner}',
    pokk: 'Pokk!',
    pokkMessage: 'Viik 60-60! Mängitakse uuesti, võitja saab +2 punkti'
  },

  // Game end
  gameEnd: {
    gameOver: 'Partii läbi!',
    winner: 'Võitja: {winner}',
    newMatch: 'Uus partii',
    newGame: 'Uus mäng',
    matchWins: 'Partiid'
  },

  // Multiplayer lobby
  lobby: {
    single: 'Üksikmäng',
    host: 'Loo võrgumäng',
    join: 'Liitu mänguga',
    enterCode: 'Sisesta ruumikood',
    chooseCode: 'Ruumikood',
    codePlaceholder: 'nt SASKU',
    codeHint: 'Jäta tühjaks juhusliku koodi jaoks. Kood jäetakse meelde.',
    yourName: 'Sinu nimi',
    namePlaceholder: 'Nimi',
    connect: 'Ühenda',
    back: 'Tagasi',
    menu: 'Menüü',
    leaveNetwork: 'Lahku võrgumängust',
    connected: 'Ühendatud',
    roomCode: 'Ruumikood',
    connecting: 'Ühendan serveriga...',
    linking: 'Ühendan mängu loojaga...',
    reconnecting: 'Taasühendan...',
    connectionError: 'Ühendus ebaõnnestus',
    notFound: 'Sellist ruumi ei leitud. Kontrolli koodi ja et looja telefon oleks lahti. Proovin uuesti...',
    serverError: 'Serveriga ei saa ühendust. Proovin uuesti...',
    p2pFailed: 'Otseühendus loojaga ebaõnnestus (võrk blokeerib). Proovin uuesti...',
    hostAway: 'Mängu looja pole kättesaadav. Ootan...',
    roomFull: 'Ruum on täis',
    disconnected: 'Ühendus katkes',
    seatPartner: 'Paariline',
    seatOpponent: 'Vastane',
    empty: 'AI',
    hint: 'Loo võrgumäng ja jaga ruumikoodi kaasmängijatega. Esimene liituja on sinu paariline, järgmised vastasmängijad. Tühjad kohad mängib AI.'
  }
};
