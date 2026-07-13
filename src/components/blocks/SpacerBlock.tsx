import React from 'react'

interface SpacerBlockProps {
  height?: 'small' | 'medium' | 'large' | 'xlarge'
}

const spacerHeights = {
  small: 'h-6',
  medium: 'h-12',
  large: 'h-24',
  xlarge: 'h-36',
}

export default function SpacerBlock({ height = 'medium' }: SpacerBlockProps) {
  return <div className={`w-full bg-transparent ${spacerHeights[height] || 'h-12'}`} />
}
