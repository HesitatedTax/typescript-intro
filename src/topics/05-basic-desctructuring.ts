interface AudioPlayer{
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
    
}

interface Details{
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer={
    audioVolume: 90,
    songDuration: 36,
    song: "Amor",
    details: {
      author: 'Emmanuel',
      year: 2022
    }
}

// const song = 'New Song';

// const { song: anotherSong, songDuration:duration, details }= audioPlayer;
// const {author, year}= details


// console.log ('Song: ', anotherSong )
// console.log ('Duration: ', duration )
// console.log ('Author: ', author);
// console.log ('Year: ', year);

const [,,trunks = 'Not found ']: string[] = ['Goku','Vegetta',];

//const trunks = dbz [3] || 'No hay personaje '
console.log ('Personaje 3: ', trunks );

export{

}