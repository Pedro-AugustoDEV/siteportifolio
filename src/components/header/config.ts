export type NavLink = {
  title: string;
  href: string;
  target?: string;
};

const links: NavLink[] = [
  {
    title: 'Início',
    href: '/'
  },
  {
    title: 'Sobre',
    href: '/#about'
  },
  {
    title: 'Skills',
    href: '/#skills'
  },
  {
    title: 'Projetos',
    href: '/#projects'
  },
  // {
  //   title: 'Skills',
  //   href: '/skills'
  // },
  // {
  //   title: 'Testimonials',
  //   href: '/testimonials'
  // },
  {
    title: 'Contato',
    href: '/#contact'
  }
];

export { links };
