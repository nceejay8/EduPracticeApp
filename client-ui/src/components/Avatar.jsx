import React, { useMemo } from 'react';
import { Avatar as DiceBearAvatar, Style } from '@dicebear/core/lite';
import adventurer from '@dicebear/styles/adventurer.json' with { type: 'json' };

// Adventurer artwork by Lisa Wischofsky, licensed under CC BY 4.0.
// https://creativecommons.org/licenses/by/4.0/
/**
 * Reusable profile avatar component using DiceBear Adventurer.
 * Generates unique avatars based on user name/seed
 *
 * @param {string} name - User's name (used as seed for avatar)
 * @param {number} size - Avatar size in pixels (default: 40)
 * @param {string} className - Additional CSS classes
 */
const adventurerStyle = new Style(adventurer);

export default function Avatar({ name = 'User', seed, size = 40, className = '' }) {
  const src = useMemo(
    () => new DiceBearAvatar(adventurerStyle, { seed: seed || name || 'User', size }).toDataUri(),
    [name, seed, size]
  );

  return (
    <img
      src={src}
      alt={`${name || 'User'} avatar`}
      width={size}
      height={size}
      className={`object-contain transition-transform ${className}`}
    />
  );
}
