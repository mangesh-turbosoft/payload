import React from 'react'

interface RichTextNode {
  type: string
  text?: string
  format?: number
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strikethrough?: boolean
  children?: RichTextNode[]
  tag?: string
  url?: string
  [key: string]: any
}

interface RichContentBlockProps {
  content: {
    root?: {
      children?: RichTextNode[]
    }
    children?: RichTextNode[]
  }
}

// Simple serializer for Lexical JSON editor output
export function serializeLexical(nodes: RichTextNode[] | undefined): React.ReactNode {
  if (!nodes) return null

  return nodes.map((node, index) => {
    if (node.type === 'text') {
      let textNode: React.ReactNode = node.text || ''
      const format = node.format ?? 0
      if (node.bold || format & 1) {
        textNode = <strong key={index}>{textNode}</strong>
      }
      if (node.italic || format & 2) {
        textNode = <em key={index}>{textNode}</em>
      }
      if (node.underline || format & 8) {
        textNode = <u key={index}>{textNode}</u>
      }
      if (node.strikethrough || format & 4) {
        textNode = (
          <span key={index} className="line-through">
            {textNode}
          </span>
        )
      }
      return <React.Fragment key={index}>{textNode}</React.Fragment>
    }

    const children = serializeLexical(node.children)

    switch (node.type) {
      case 'heading': {
        const Tag = (node.tag || 'h2') as keyof React.JSX.IntrinsicElements
        let headingClass = 'font-oswald uppercase font-bold text-white my-4 '
        if (Tag === 'h1') headingClass += 'text-4xl md:text-5xl'
        else if (Tag === 'h2') headingClass += 'text-3xl md:text-4xl'
        else if (Tag === 'h3') headingClass += 'text-2xl md:text-3xl'
        else headingClass += 'text-xl md:text-2xl'

        return (
          <Tag key={index} className={headingClass}>
            {children}
          </Tag>
        )
      }
      case 'list': {
        const ListTag = (node.tag === 'ol' ? 'ol' : 'ul') as keyof React.JSX.IntrinsicElements
        const listClass =
          node.tag === 'ol'
            ? 'list-decimal pl-6 my-4 text-zinc-300 space-y-2'
            : 'list-disc pl-6 my-4 text-zinc-300 space-y-2'
        return (
          <ListTag key={index} className={listClass}>
            {children}
          </ListTag>
        )
      }
      case 'listitem':
        return (
          <li key={index} className="leading-relaxed">
            {children}
          </li>
        )
      case 'quote':
        return (
          <blockquote
            key={index}
            className="border-l-4 border-red-500 pl-4 my-4 italic text-zinc-400"
          >
            {children}
          </blockquote>
        )
      case 'link':
      case 'autolink':
        return (
          <a
            key={index}
            href={node.url || node.fields?.url || '#'}
            target={node.newTab ? '_blank' : undefined}
            rel="noreferrer"
            className="text-red-500 hover:underline"
          >
            {children}
          </a>
        )
      case 'paragraph':
      default:
        return (
          <p key={index} className="leading-8 text-zinc-300 my-4">
            {children}
          </p>
        )
    }
  })
}

export default function RichContentBlock({ content }: RichContentBlockProps) {
  if (!content) return null

  const nodes = content.root?.children || content.children

  return (
    <section className="bg-zinc-950 px-5 py-12 text-white lg:px-8">
      <div className="mx-auto max-w-4xl">{serializeLexical(nodes)}</div>
    </section>
  )
}
