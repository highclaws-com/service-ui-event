import SHA256 from 'crypto-js/sha256'
import { createAvatar } from '@dicebear/core'
import * as pixelArt from '@dicebear/pixel-art'

export const avatarProps = (name) => {
  const normalized = name.trim().toLowerCase()
  return { image: createAvatar(pixelArt, { seed: SHA256(normalized).toString() }).toDataUri() }
}
