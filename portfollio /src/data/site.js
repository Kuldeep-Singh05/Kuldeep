/**
 * Edit this file to update personal details, links, and projects.
 * Leave a URL empty ("") until the real link is ready — the UI will not invent one.
 */

export const site = {
  name: 'Kuldeep Singh',
  firstName: 'Kuldeep',
  lastName: 'Singh',
  role: 'Frontend Developer',
  intro:
    'I build modern, responsive and interactive web experiences with clean code and creative design.',
  resumePath: '/Kuldeep-Singh-Resume.pdf',
  resumeFileName: 'Kuldeep-Singh-Resume.pdf',
}

export const socials = {
  // Add your real profile URLs here.
  github: '',
  linkedin: '',
  email: 'kuldeepnadcab@gmail.com',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const skills = [
  { name: 'HTML5', icon: 'html', group: 'Frontend', detail: 'Semantic page structure' },
  { name: 'CSS3', icon: 'css', group: 'Frontend', detail: 'Layout, spacing, and visual style' },
  { name: 'JavaScript', icon: 'javascript', group: 'Frontend', detail: 'Interaction and page behavior' },
  { name: 'React.js', icon: 'react', group: 'Frontend', detail: 'Component-based interfaces' },
  { name: 'Tailwind CSS', icon: 'tailwind', group: 'Frontend', detail: 'Utility-first styling' },
  { name: 'Responsive Web Design', icon: 'responsive', group: 'Frontend', detail: 'Layouts that adapt across screens' },
  { name: 'Git', icon: 'git', group: 'Workflow', detail: 'Version control for project history' },
  { name: 'GitHub', icon: 'github', group: 'Workflow', detail: 'Repository hosting and collaboration' },
]

export const projects = [
  {
    id: 'rento-x',
    title: 'Rento X',
    description:
      'A modern car rental website with a vehicle showcase and a clean booking interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/rento-x-car.jpg',
    imageAlt: 'Dark studio photo of a sports car for the Rento X rental website',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'redx-ecommerce',
    title: 'RedX Ecommerce',
    description:
      'A modern ecommerce website with product browsing, a shopping-focused layout, and responsive design.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/redx-ecommerce.jpg',
    imageAlt: 'Clothing racks in a boutique used as the RedX ecommerce project preview',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'starbucks-clone',
    title: 'Starbucks Website Clone',
    description:
      'A frontend clone of a coffee brand website with a menu-style layout and responsive pages.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/starbucks-clone.jpg',
    imageAlt: 'Coffee cup photo used as the Starbucks website clone preview',
    liveUrl: '',
    githubUrl: '',
  },
]
