
import {
    GraduationCap,
    Cpu,
    Building2,
    Factory,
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
        slug: 'edtech-training',
        number: '01',
        title: 'Specialist Training & EdTech',
        subtitle: 'Professional learning / safety / preparedness',
        description:
            'We deliver specialist training, professional development and education technology solutions that strengthen individual capability and organisational readiness.',
        benefit:
            'Practical learning and specialist development help individuals and organisations build the knowledge, skills and preparedness needed in demanding operating environments.',
        details: [
            'Defensive driving training',
            'Safe and Secure Approaches in Field Environments (SSAFE)',
            'Online Virtual Safety Awareness Training (OVSAT)',
            'Hostile Environment Awareness Training (HEAT)',
            'Medical, first aid and emergency-response training',
            'Security awareness and situational-awareness training',
            'Critical infrastructure and operational preparedness training',
            'Education technology and digital learning solutions',
            'Professional and organisational capacity development',
        ],
        image: imagePath('edtech-training.jpeg'),
        imageAlt: 'A four-wheel-drive vehicle on a specialist training route',
        icon: GraduationCap,
    },
    {
        slug: 'integrated-technologies-solutions',
        number: '02',
        title: 'Integrated Technologies & Solutions',
        subtitle: 'Security systems / ICT / cyber / technology integration',
        description:
            'We provide integrated technology solutions that connect security systems, ICT infrastructure, cybersecurity and digital capabilities to support secure and efficient operations.',
        benefit:
            'Connecting technology, infrastructure and specialist expertise helps organisations improve visibility, manage access, protect information and maintain dependable systems.',
        details: [
            'CCTV surveillance and video management systems',
            'Intruder alarm and detection systems',
            'Access control and identity management',
            'Security systems integration and maintenance',
            'ICT infrastructure design and implementation',
            'Network infrastructure, routers, switches and wireless solutions',
            'Server, workstation and end-user technical support',
            'Cybersecurity consultancy and assessments',
            'Data protection and information security solutions',
            'Security operations centres and video-wall installations',
            'Web development and digital technology solutions',
            'Technology consultancy and solution planning',
        ],
        image: imagePath('security-systems.jpg'),
        imageAlt: 'Integrated security surveillance and access control technology',
        icon: Cpu,
    },
    {
        slug: 'facilities-management-hr-services',
        number: '03',
        title: 'Facilities Management & HR Services',
        subtitle: 'Facilities operations / workforce / operational support',
        description:
            'We support organisations with facilities management, workforce solutions and human resource services that contribute to well-managed, productive and secure operating environments.',
        benefit:
            'Coordinated facilities and workforce support helps organisations maintain service standards, manage operational requirements and focus on their core activities.',
        details: [
            'Facilities management and operational coordination',
            'Man-guarding and physical security personnel',
            'Corporate cleaning and soft services',
            'Workplace and site support services',
            'Human resource management support',
            'Workforce sourcing and personnel coordination',
            'Staff administration and operational support',
            'Workplace standards and service management',
        ],
        image: imagePath('security-guarding.png'),
        imageAlt: 'Professional security personnel supporting workplace operations',
        icon: Building2,
    },
    {
        slug: 'branding-manufacturing',
        number: '04',
        title: 'Branding & Manufacturing',
        subtitle: 'Corporate branding / apparel / specialist production',
        description:
            'We deliver branding, creative production, specialist apparel and manufacturing solutions that help organisations communicate their identity and equip their teams.',
        benefit:
            'Combining creative design with production capability helps organisations maintain consistent brand presentation and access purpose-built products and apparel.',
        details: [
            'Corporate identity and brand development',
            'Graphic design and creative services',
            'Logo design and brand applications',
            'Corporate signage and visual branding',
            'Promotional materials and merchandise',
            'Branded uniforms and corporate apparel',
            'Specialist security and operational uniforms',
            'Outdoor and tactical gear',
            'Custom apparel and product manufacturing',
            'Branding, printing and production services',
        ],
        image: imagePath('branding-manufacturing.jpg'),
        imageAlt: 'Specialist apparel and branded product manufacturing',
        icon: Factory,
    },
]
