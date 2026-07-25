export interface ProjectImage {
  id: string
  src: string
  alt: string
  width: number
  height: number
}

export function useProjects() {
  const images: ProjectImage[] = [
    { id: 'r1', src: '/images/projects/Photo-1.webp', alt: 'Realizacja ogrodu 1', width: 451, height: 601 },
    { id: 'r2', src: '/images/projects/Photo-2.webp', alt: 'Realizacja ogrodu 2', width: 452, height: 338 },
    { id: 'r3', src: '/images/projects/Photo-3.webp', alt: 'Realizacja ogrodu 3', width: 451, height: 451 },
    { id: 'r5', src: '/images/projects/Photo-5.webp', alt: 'Realizacja ogrodu 5', width: 452, height: 452 },
    { id: 'r6', src: '/images/projects/Photo-6.webp', alt: 'Realizacja ogrodu 6', width: 451, height: 603 },
    { id: 'r4', src: '/images/projects/Photo-4.webp', alt: 'Realizacja ogrodu 4', width: 451, height: 452 },
    { id: 'r8', src: '/images/projects/Photo-8.webp', alt: 'Realizacja ogrodu 8', width: 452, height: 601 },
    { id: 'r7', src: '/images/projects/Photo-7.webp', alt: 'Realizacja ogrodu 7', width: 451, height: 338 },
    { id: 'r9', src: '/images/projects/Photo-9.webp', alt: 'Realizacja ogrodu 9', width: 451, height: 338 },
    { id: 'r10', src: '/images/projects/Photo-10.webp', alt: 'Realizacja ogrodu 10', width: 736, height: 1330 },
    { id: 'r11', src: '/images/projects/Photo-11.webp', alt: 'Realizacja ogrodu 11', width: 904, height: 678 },
    { id: 'r12', src: '/images/projects/Photo-12.webp', alt: 'Realizacja ogrodu 12', width: 904, height: 1356 },
  ]

  return { images }
}
