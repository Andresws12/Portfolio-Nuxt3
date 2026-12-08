import type { WorkData } from '../../shared/types/work'

/** Technologies follow the catalog order (vue, angular, net, react, jquery, typescript, php).
 * Adding a job: one entry here plus a `works.<id>` block in each locale. */
export const works: WorkData[] = [
  {
    id: 'iskaypet',
    slug: 'iskaypet-view',
    logo: { src: '/img/iskaypet.webp', width: 250, height: 58 },
    start: '2021-11-01',
    end: null,
    technologies: ['vue', 'react', 'jquery', 'typescript'],
    highlights: ['ecommerce', 'componentLibrary', 'ssrProject'],
  },
  {
    id: 'cloudappi',
    slug: 'cloudappi-view',
    logo: { src: '/img/cloudappi.webp', width: 250, height: 177 },
    start: '2021-03-01',
    end: '2021-11-01',
    technologies: ['vue', 'angular', 'net', 'react', 'jquery', 'typescript'],
    highlights: ['simulation', 'mapManagement', 'listing'],
  },
  {
    id: 'star',
    slug: 'star-view',
    logo: { src: '/img/star.webp', width: 250, height: 129 },
    start: '2019-02-01',
    end: '2021-02-01',
    technologies: ['vue', 'net', 'jquery', 'typescript'],
    highlights: ['smartSearch', 'techService', 'productListing', 'dataManager', 'wholesale'],
  },
  {
    id: 'pantallazo',
    slug: 'pantallazo-view',
    logo: { src: '/img/pantallazo.webp', width: 250, height: 96 },
    start: '2018-08-01',
    end: '2019-02-01',
    technologies: ['jquery', 'typescript', 'php'],
    highlights: ['pos', 'wordpress'],
  },
]
