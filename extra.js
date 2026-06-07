
songs =[
    {songName : 'Bajirao Mastani',songDes: 'Sanjay Leela Bhansali, Shreya Ghoshal,Ganesh ,Farhan..', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/1.mp3' },
    {songName : 'Kal Ho na ho',songDes: 'The song is sung by Sonu Nigam, composed by Shankar–Ehsaan–Loy, and written by Javed Akhtar.', SongImage:'https://topbestlyrics.com/wp-content/uploads/2020/08/har-ghadi-badal-rahi-hai-lyrics-1024x576.jpg', songPath: 'audio/2.mp3' },
    {songName : 'Kedarnath',songDes: 'Sushant Singh Rajput (as Mansoor) and Sara Ali Khan (as Mukku)', SongImage:'https://m.media-amazon.com/images/M/MV5BYzZjNDBiZGQtYjBjMS00N2Q3LWFkNmMtOTMzYzc1NjEzY2IxXkEyXkFqcGc@._V1_.jpg', songPath: 'audio/3.mp3' },
    {songName : 'Ve Kamleya',songDes: 'The soulful track is sung by renowned singers Arijit Singh and Shreya Ghoshal, along with Shadab Faridi and Altamash Faridi', SongImage:'https://i.ytimg.com/vi/sHSdJzXe8Jg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBVrOmnsLXo-3slvceSNV8Q8XFqCA', songPath: 'audio/4.mp3' },
    {songName : 'Kesari',songDes: 'he primary singer of the popular song "Teri Mitti" from the 2019 movie Kesari is B Praak.', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/5.mp3' },
    {songName : 'Channa Mereya',songDes: 'It was composed by Pritam and written by Amitabh Bhattacharya', SongImage:'https://m.media-amazon.com/images/M/MV5BYzUxMTUzMTEtY2Q4OC00Y2ZjLWIzODQtMGNhMmU3YTYyYTcwXkEyXkFqcGc@._V1_.jpg', songPath: 'audio/6.mp3' },
    {songName : 'Bhool Bhulaiyaa',songDes: 'Features a mix of returning artists and new collaborators.', SongImage:'https://m.media-amazon.com/images/M/MV5BOTk1MDQxZTQtMTI0OC00ZTc5LTgxNjgtNzhmY2M4ZWY0OTgyXkEyXkFqcGc@._V1_.jpg', songPath: 'audio/7.mp3' },
    {songName : 'Song 8',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/8.mp3' },,
    {songName : 'Song 9',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/9.mp3' },
    {songName : 'Song 10',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/10.mp3' },
    {songName : 'Song 11',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/11.mp3' },
    {songName : 'Song 12',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/12.mp3' },
    {songName : 'Song 13',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/13.mp3' },
    {songName : 'Song 14',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/14mp3' },
    {songName : 'Song 15',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/15.mp3' },
    {songName : 'Song 16',songDes: '', SongImage:'https://upload.wikimedia.org/wikipedia/en/8/8d/Bajirao_Mastani_%28album_cover%29.jpg', songPath: 'audio/16.mp3' }
]
allMusic.forEach((element,i)=>{
    element.getElementsByTagName('img')[0].src= song[i].songImage;
    element.getElementsByClassName('img-title-info')[0].innerText = songs[i].songName;
    element.getElementsByClassName('img-des-info')[0].innerText = songs[i].songDes;
})
