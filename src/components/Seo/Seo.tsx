import { useEffect } from 'react'
import { useProject } from '@/hooks/useProject'

export default function Seo() {

  const { meta } = useProject()

  useEffect(() => {

    if (!meta) return

    document.title = meta.title

  }, [meta])

  return null

}