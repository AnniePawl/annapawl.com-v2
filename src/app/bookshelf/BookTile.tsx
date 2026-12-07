import Image from "next/image";
import { Headphones, Heart } from "lucide-react";
import { AUDIOBOOK_TAG, FAVORITE_TAG, type BookInfo, type BookLookup } from "../../lib/googleBooks";

export interface ShelfEntry {
  lookup: BookLookup;
  info: BookInfo | null;
}


export default function BookTile({ lookup, info }: ShelfEntry) {
  const title = lookup.title;
  const author = info?.authors?.join(", ") || lookup.author || "Unknown author";
  // manual coverUrl in data.ts wins over whatever Google Books returned
  const thumbnail = lookup.coverUrl ?? info?.thumbnail ?? null;

  const cover = (
    <div className="bookshelf-cover relative aspect-[2/3] w-full overflow-hidden transition-transform duration-[var(--motion-hover-duration)] ease-[var(--motion-hover-ease)] group-hover:-translate-y-1">
      {thumbnail ? (
        <Image
          src={thumbnail}
          alt={`Cover of ${title}`}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 25vw, 33vw"
          className="object-contain"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-3 text-center text-sm text-[var(--text-muted)]">
          {title}
        </div>
      )}

    </div>
  );

  const isFavorite = lookup.tags?.includes(FAVORITE_TAG) ?? false;
  const isAudiobook = lookup.tags?.includes(AUDIOBOOK_TAG) ?? false;

  const meta = (
    <div className="bookshelf-tile-meta">
      <p className="bookshelf-tile-title">
        {title}
        {isFavorite && (
          // Favorites get a small red heart after the title.
          <span className="bookshelf-favorite" title="Favorite">
            <Heart aria-hidden="true" fill="currentColor" strokeWidth={0} />
            <span className="sr-only">Favorite</span>
          </span>
        )}
        {isAudiobook && (
          // Audiobooks get small headphones, the same way favorites get a heart.
          <span className="bookshelf-audiobook" title="Audiobook">
            <Headphones aria-hidden="true" strokeWidth={2.5} />
            <span className="sr-only">Audiobook</span>
          </span>
        )}
      </p>
      <p className="bookshelf-tile-author">{author}</p>
      {lookup.tags && lookup.tags.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          {/* {lookup.tags.map((tag) => (
            <Badge key={tag} variant="neutral">
              {tag}
            </Badge>
          ))} */}
        </div>
      )}
    </div>
  );

  if (info?.infoLink) {
    return (
      <a
        href={info.infoLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group focus-ring block rounded-[var(--radius-md)]"
      >
        {cover}
        {meta}
      </a>
    );
  }

  return (
    <div className="group">
      {cover}
      {meta}
    </div>
  );
}
