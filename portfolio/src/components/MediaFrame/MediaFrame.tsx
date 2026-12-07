import { ImageIcon } from 'lucide-react';
import type { AssetSlot } from '../../assets/images';
import './MediaFrame.css';

interface MediaFrameProps {
  asset: AssetSlot;
  aspect?: 'portrait' | 'landscape' | 'wide';
  label?: string;
  priority?: boolean;
}

/**
 * Renders either a real supplied image or a structured architectural slot
 * indicating exactly where the portrait or screenshot will appear.
 */
export function MediaFrame({
  asset,
  aspect = 'landscape',
  label,
  priority = false,
}: MediaFrameProps) {
  return (
    <figure className={`media-frame media-frame--${aspect}`}>
      <div className="media-frame__viewport">
        {asset.src ? (
          <img
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="media-frame__img"
          />
        ) : (
          <div className="media-frame__placeholder" role="img" aria-label={asset.alt}>
            <div className="media-frame__grid" aria-hidden="true" />
            <div className="media-frame__placeholder-inner">
              <span className="media-frame__icon-box" aria-hidden="true">
                <ImageIcon size={20} strokeWidth={1.6} />
              </span>
              <span className="media-frame__slot-label">{label ?? 'Asset Slot'}</span>
              <p className="media-frame__slot-note">{asset.placeholderNote}</p>
              <code className="media-frame__slot-path">{asset.placeholderPath}</code>
            </div>
          </div>
        )}
      </div>
    </figure>
  );
}
