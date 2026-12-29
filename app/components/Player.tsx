type Video = { film: 'walk' | 'coat' | 'wish'; title: string };

export default function Player({ film, title }: Video) {
  const path = '/stories/' + film;
  return (
    <video controls playsInline preload="none" className="sr-player" aria-label={title}
      poster={path + (film === 'walk' ? '.jpg' : '.webp')}>
      <source src={path + '.mp4'} type="video/mp4" />
      <track kind="captions" src={path + '.vtt'} srcLang="zh" label="中文" />
      <a href={path + '.mp4'}>观看《{title}》</a>
    </video>
  );
}
