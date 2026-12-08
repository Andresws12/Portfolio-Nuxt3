import type { TechId, Technology } from '../../shared/types/work'

export const technologies: Record<TechId, Technology> = {
  vue: { id: 'vue', name: 'Vue', icon: '/img/tech/vue.svg' },
  angular: { id: 'angular', name: 'Angular', icon: '/img/tech/angular.svg' },
  net: { id: 'net', name: '.NET', icon: '/img/tech/net.svg' },
  react: { id: 'react', name: 'React', icon: '/img/tech/react.svg' },
  nextjs: { id: 'nextjs', name: 'Next.js', icon: '/img/tech/nextjs.svg' },
  jquery: { id: 'jquery', name: 'jQuery', icon: '/img/tech/jquery.svg' },
  typescript: { id: 'typescript', name: 'TypeScript', icon: '/img/tech/typescript.svg' },
  php: { id: 'php', name: 'PHP', icon: '/img/tech/php.svg' },
}
