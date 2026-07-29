import {
  useContext,
} from 'react'

import {
  ProjectContext,
} from '@/context/ProjectContext'

export function useProject() {

  const context =
    useContext(
      ProjectContext,
    )

  if (!context) {

    throw new Error(
      'useProject deve ser usado dentro de ProjectProvider',
    )

  }

  const {
    project,
  } = context

  return {

    /**
     * Projeto completo
     */
    project,

    /**
     * Assets
     */
    assets:
      project.assets,

    /**
     * Locales disponíveis
     */
    locales:
      project.locales,

    /**
     * URL do site
     */
    siteUrl:
      project.siteUrl,

    /**
     * Slug
     */
    slug:
      project.slug,

  }

}