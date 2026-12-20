import { AppWindow, MapPinCheck, Monitor, Mouse, Network, Printer, Server, ShieldCheck, Wrench } from 'lucide-react'
import { images } from './images'

/** `id` doubles as the enquiry key used by forms, URLs and (later) a CRM. */
export const hardware = [
  {
    id: 'desktops-laptops', icon: Monitor, image: images.workstation,
    title: 'Desktop Computers and Laptops', short: 'Desktops and laptops',
    text: 'Computers for office desks, shop counters and home use, matched to the work you need them to do.',
    points: ['Single units or multiple systems', 'Help choosing a configuration'],
  },
  {
    id: 'printers-scanners', icon: Printer, image: images.printer,
    title: 'Printers, Scanners and Photocopiers', short: 'Printers and scanners',
    text: 'Document equipment for individual desks and shared office use, chosen around what you print, scan and copy.',
    points: ['Print, scan and copy equipment', 'Maintenance available under AMC'],
  },
  {
    id: 'servers-workstations', icon: Server, image: images.servers,
    title: 'Servers and Workstations', short: 'Servers and workstations',
    text: 'Equipment for shared files, business applications and demanding workloads.',
    points: ['Discussed around your workload', 'Maintenance available under AMC'],
  },
  {
    id: 'accessories', icon: Mouse, image: images.mouse,
    title: 'Computer Accessories and Peripherals', short: 'Accessories',
    text: 'The everyday items that keep a workstation complete and comfortable to use.',
    points: ['For new and existing systems', 'Walk-in customers welcome'],
  },
  {
    id: 'software', icon: AppWindow, image: images.software,
    title: 'Software and Operating Systems', short: 'Software',
    text: 'Operating systems and software for new computers and for systems already in use.',
    points: ['For home and business systems', 'Help choosing what you need'],
  },
]

export const services = [
  {
    id: 'repair-maintenance', icon: Wrench, image: images.repair,
    title: 'IT Hardware Repair and Maintenance', short: 'Repair and maintenance',
    text: 'Fault finding, repair and upkeep for computers, printers and other IT equipment.',
  },
  {
    id: 'amc', icon: ShieldCheck, image: images.desk,
    title: 'Annual Maintenance Contracts', short: 'Annual maintenance contracts',
    text: 'One agreement covering the care of your IT equipment through the year.',
    href: '/amc-it-solutions',
  },
  {
    id: 'onsite-support', icon: MapPinCheck, image: images.serverAisle,
    title: 'On-site Technical Support', short: 'On-site technical support',
    text: 'Technical help at your own premises, so equipment can be checked where it is used.',
  },
  {
    id: 'infrastructure-setup', icon: Network, image: images.office,
    title: 'Office IT Infrastructure Setup', short: 'Office IT setup',
    text: 'Computers, printers, servers and networking planned and set up together for your office.',
  },
]

export const enquiryTopics = [...hardware, ...services].map(({ id, title }) => ({ id, title }))
export const topicTitle = (id) => enquiryTopics.find((t) => t.id === id)?.title ?? 'General enquiry'

export const customerTypes = [
  'Corporate office or private company',
  'Government department or institution',
  'Small business or local shop',
  'Individual customer',
]
