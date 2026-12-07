import {
    GraduationCap,
    Lightbulb,
    Network,
    Palette,
    Server,
    ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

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
        image:
            'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=75',
        imageAlt: 'Security monitoring equipment in a control room',
        icon: ShieldCheck,
    },
    {
        slug: 'network-infrastructure',
        number: '02',
        title: 'Networking & Structured Cabling',
        subtitle: 'Enterprise networks / connectivity',
        description:
            'Infrastructure services spanning structured cabling, telecommunications and enterprise network environments.',
        benefit:
            'Well-planned cabling and network infrastructure provides a foundation for reliable organisational connectivity.',
        details: [
            'Structured cabling',
            'Enterprise wired and wireless networks',
            'Telecommunications infrastructure',
            'Unified communications',
        ],
        image:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=75',
        imageAlt: 'Close-up of a circuit board representing network technology',
        icon: Network,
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
            'Security and network systems integration',
            'Security operations centre and video-wall installation',
        ],
        image:
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=75',
        imageAlt: 'Technology professionals collaborating at a workstation',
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
        image:
            'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=75',
        imageAlt: 'A team discussing technology and project planning',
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
        image:
            'https://tribus-tsg.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-09-at-4.51.54-PM-900x622.jpeg',
        imageAlt: 'Participants attending a professional training session',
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
        image:
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=75',
        imageAlt: 'Creative team collaborating on branded materials',
        icon: Palette,
    },
]

export const featuredServices = services.slice(0, 4)
