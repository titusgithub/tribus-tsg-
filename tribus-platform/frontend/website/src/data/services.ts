
import {
    ShieldCheck,
    Building2,
    GraduationCap,
    Network,
    Factory,
} from 'lucide-react'

export const services = [
    {
        slug: 'security-governance',
        number: '01',
        title: 'Security & Governance',
        subtitle: 'Protection. Control. Confidence.',
        description:
            'Integrated security solutions and governance support designed to protect people, assets and business operations.',
        details: [
            'Security systems and surveillance',
            'Access control solutions',
            'Risk and operational support',
        ],
        image:
            'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=85',
        icon: ShieldCheck,
    },
    {
        slug: 'facilities-hr',
        number: '02',
        title: 'Facilities & HR Services',
        subtitle: 'People and spaces, managed better.',
        description:
            'Practical facilities and workforce support that helps organisations maintain efficient, organised environments.',
        details: [
            'Facilities management support',
            'Workforce coordination',
            'Operational administration',
        ],
        image:
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
        icon: Building2,
    },
    {
        slug: 'training-development',
        number: '03',
        title: 'Training & Development',
        subtitle: 'Build capability. Create impact.',
        description:
            'Learning and development solutions that strengthen individual capabilities and improve organisational performance.',
        details: [
            'Professional development',
            'Technical skills training',
            'Workplace capacity building',
        ],
        image:
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=85',
        icon: GraduationCap,
    },
    {
        slug: 'technical-services',
        number: '04',
        title: 'Technical Services',
        subtitle: 'Technology that keeps you moving.',
        description:
            'Technology and infrastructure support to help organisations maintain reliable, secure and efficient operations.',
        details: [
            'ICT infrastructure support',
            'Networking and connectivity',
            'Security technology systems',
        ],
        image:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
        icon: Network,
    },
    {
        slug: 'manufacturing',
        number: '05',
        title: 'Manufacturing',
        subtitle: 'Turning ideas into practical solutions.',
        description:
            'Manufacturing-related support focused on practical solutions, quality and dependable operational delivery.',
        details: [
            'Production support',
            'Operational coordination',
            'Quality-focused processes',
        ],
        image:
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
        icon: Factory,
    },
]
