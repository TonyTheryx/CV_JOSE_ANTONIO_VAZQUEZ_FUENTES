import nostalgiaGif from "./Images/90SNostalgiaGIF.gif";
import happy2000sGif from "./Images/Happy 2000S GIF.gif";
import newWaveGif from "./Images/New Wave 80S GIF.gif";
import drivingGamesGif from "./Images/Driving Video Games GIF.gif";
import videoGamesArtGif from "./Images/Video Games Art GIF by Polygon1993.gif";

const gifs = [
  { src: happy2000sGif, alt: "Happy 2000s nostalgia animation", position: "top" },
  { src: nostalgiaGif, alt: "Tamagochi", position: "bottom" },
  { src: newWaveGif, alt: "New Wave 80s animation", position: "top" },
  { src: drivingGamesGif, alt: "Driving video games animation", position: "bottom" },
  { src: videoGamesArtGif, alt: "Video games art animation", position: "top" },
] as const;

export default function GifCarousel() {
  return (
    <section className="home-gif-row" aria-label="Animated nostalgia gallery">
      {gifs.map(({ src, alt, position }) => (
        <div className={`home-gif-oval home-gif-oval--${position}`} key={src}>
          <img src={src} alt={alt} />
        </div>
      ))}
    </section>
  );
}
