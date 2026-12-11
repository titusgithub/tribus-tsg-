import {
    GraduationCap,
    Lightbulb,
    Palette,
    Server,
    ShieldCheck,
    UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const imagePath = (filename: string) =>
    `${import.meta.env.BASE_URL}images/${filename}`

export type Service = {
    slug: string
    number: string
    title: string
    subtitle: string
    description: string
    benefit: string
    details: string[]
    image: string
    imageAlt: string
    icon: LucideIcon
}

export const services: Service[] = [
    {
        slug: 'security-systems',
        number: '01',
        title: 'Security Systems',
        subtitle: 'CCTV / access control / alarms',
        description:
            'Surveillance, alarm and access-control solutions to help organisations monitor facilities and manage entry.',
        benefit:
            'A coordinated security setup can support visibility, controlled access and ongoing system operation.',
        details: [
            'CCTV surveillance systems',
            'Intruder alarm systems',
            'Access control systems',
            'Security system integration and maintenance',
        ],
        image: imagePath('security-systems.jpg'),
        imageAlt: 'Tribus technician installing a security camera',
        icon: ShieldCheck,
    },
    {
        slug: 'security-guarding',
        number: '02',
        title: 'Security, Facilities & Soft Services',
        subtitle: 'Man-guarding / facilities / soft services',
        description:
            'Man-guarding, facilities management and corporate cleaning services to help organisations maintain secure, well-managed workplaces.',
        benefit:
            'A coordinated service covering on-site security, facility operations and day-to-day workplace cleanliness.',
        details: [
            'Man-guard services',
            'Facilities management services',
            'Corporate cleaning and soft services',
        ],
        image: imagePath('security-guarding.png'),
        imageAlt: 'Tribus security guard using a radio while on duty',
        icon: UserRound,
    },
    {
        slug: 'ict-infrastructure-support',
        number: '03',
        title: 'ICT Infrastructure & Technical Support',
        subtitle: 'Infrastructure / integration / support',
        description:
            'ICT infrastructure and technical support for organisations, including the integration and maintenance of technology systems.',
        benefit:
            'Coordinated infrastructure and technical support can help systems work together and remain serviceable.',
        details: [
            'ICT infrastructure',
            'Technical support',
            'Security and ICT systems integration',
            'Security operations centre and video-wall installation',
        ],
        image: imagePath('ict-infrastructure.jpg'),
        imageAlt: 'A video-conferencing workstation with remote participants',
        icon: Server,
    },
    {
        slug: 'it-consulting',
        number: '04',
        title: 'IT Consulting & Technology Solutions',
        subtitle: 'Consultancy / tailored solutions',
        description:
            'Technology, cybersecurity and security consultancy to help organisations assess requirements and consider practical solutions.',
        benefit:
            'Consultancy helps align technology choices with an organisation’s needs and operating context.',
        details: [
            'IT consulting and technology solutions',
            'Security transformation and consultancy',
            'Security assessments and audits',
            'Technical solution planning',
            'UI/UX and web development',
        ],
        image: imagePath('it-consulting.jpg'),
        imageAlt: 'A technology consultant presenting during a workshop',
        icon: Lightbulb,
    },
    {
        slug: 'edtech-training',
        number: '05',
        title: 'EdTech & Specialist Training',
        subtitle: 'Learning / safety / preparedness',
        description:
            'The training portfolio includes specialist safety, security-awareness and preparedness courses.',
        benefit:
            'Practical learning can help participants build knowledge for specific safety and operational contexts.',
        details: [
            'Defensive driving training',
            'Safe and Secure Approaches in Field Environments (SSAFE)',
            'Online Virtual Safety Awareness Training (OVSAT)',
            'Critical infrastructure and emergency-response training',
            'HEAT and situational-awareness training',
        ],
        image: imagePath('edtech-training.jpeg'),
        imageAlt: 'A four-wheel-drive vehicle on a training route',
        icon: GraduationCap,
    },
    {
        slug: 'branding-manufacturing',
        number: '06',
        title: 'Branding & Manufacturing',
        subtitle: 'Branding / creative / specialist gear',
        description:
            'Branding and creative services, promotional materials, signage and outdoor or tactical gear.',
        benefit:
            'A connected range of creative and production services supports organisations with branded materials and gear.',
        details: [
            'Branding and signage',
            'Promotional materials and apparel',
            'Outdoor and tactical gear',
            'Graphic, logo and digital design',
        ],
        image: imagePath('branding-manufacturing.jpg'),
        imageAlt: 'A green field jacket from the specialist gear range',
        icon: Palette,
    },
]
