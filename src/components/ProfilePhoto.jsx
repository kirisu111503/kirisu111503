import React from 'react';
import ImagePreview from './ImagePreview';

export default function ProfilePhoto() {
  return (
    <ImagePreview src="/pfp.jpg" alt="Christian A. Isiderio" title="Christian A. Isiderio"
      label="Open profile photo preview" className="block w-full overflow-hidden rounded-2xl md:rounded-[1.5rem]">
      <img src="/pfp.jpg" alt="Christian A. Isiderio" className="aspect-square w-full object-cover" />
    </ImagePreview>
  );
}
