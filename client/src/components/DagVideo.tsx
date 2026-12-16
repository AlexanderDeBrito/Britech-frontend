import { DAG_VIDEO } from '@/lib/dag';

export interface SiteVideo {
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  caption: string;
}

/**
 * Player de vídeo do site. Sem autoplay e com preload="none": nada é baixado
 * até a pessoa dar play. Largura/altura e aspect-ratio fixos evitam CLS.
 */
export function VideoPlayer({ video, className = '' }: { video: SiteVideo; className?: string }) {
  const { src, poster, width, height, title, caption } = video;
  return (
    <figure className={className}>
      <div className="rounded-2xl border border-border bg-card p-1.5 md:p-2">
        <video
          className="block h-auto w-full rounded-xl bg-background"
          style={{ aspectRatio: `${width} / ${height}` }}
          controls
          playsInline
          preload="none"
          poster={poster}
          width={width}
          height={height}
          aria-label={title}
        >
          <source src={src} type="video/mp4" />
          Seu navegador não reproduz vídeo. <a href={src}>Baixe o vídeo</a>.
        </video>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{title}</span> · {caption}
      </figcaption>
    </figure>
  );
}

/** Player do vídeo explicativo do DAG (some se DAG_VIDEO for null). */
export function DagVideoPlayer({ className = '' }: { className?: string }) {
  if (!DAG_VIDEO) return null;
  return <VideoPlayer video={DAG_VIDEO} className={className} />;
}

/** Seção do vídeo em /dag. Não renderiza nada enquanto não houver vídeo. */
export function DagVideo() {
  if (!DAG_VIDEO) return null;
  return (
    <section aria-labelledby="video-titulo" className="border-t border-border py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <h2 id="video-titulo" className="mb-4 text-center">
            Veja o DAG funcionando
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-lead text-muted-foreground">
            Uma tarefa atravessando o fluxo inteiro, dos agentes aos gates em que as pessoas decidem.
          </p>
          <DagVideoPlayer />
        </div>
      </div>
    </section>
  );
}
