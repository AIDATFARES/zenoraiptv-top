import Image from 'next/image';

const order = ['05', '12', '01', '16', '08', '03', '14', '10', '17', '06', '02', '13', '09', '04', '15', '07', '11'];

/** One slow row of small movie and series posters moving sideways. Pauses on hover. */
export default function PosterStrip() {
  const list = [...order, ...order];
  return (
    <div className="reel" role="group" aria-label="A few of the movie and series posters in the VOD library">
      <ul className="reel__track">
        {list.map((n, i) => (
          <li key={`${n}-${i}`} aria-hidden={i >= order.length ? 'true' : undefined}>
            <Image src={`/images/posters/zn-poster-${n}.webp`} alt="" width={320} height={480} sizes="128px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}
