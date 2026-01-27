import axios from 'axios';

const LYRICS_API = 'https://api.lyrics.ovh/v1';

export const getLyrics = async (artist, title) => {
  try {
    let cleanArtist = artist.split(/,|feat|&| x /i)[0].trim();
    
    let cleanTitle = title.split(/[\(-]/)[0].trim();

    console.log(`Lyrics Lookup: ${cleanArtist} - ${cleanTitle}`);

    const response = await axios.get(`${LYRICS_API}/${cleanArtist}/${cleanTitle}`);
    
    if (response.data && response.data.lyrics) {
        return response.data.lyrics;
    }
    return "Lyrics not found for this track.";

  } catch (error) {
    return "Lyrics not available.";
  }
};