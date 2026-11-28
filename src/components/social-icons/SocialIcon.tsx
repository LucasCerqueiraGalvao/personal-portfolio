import { FaEnvelope, FaGithub, FaGraduationCap, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import type { SocialKey } from "../../content/profile";

const ICONS = {
    linkedin: FaLinkedin,
    github: FaGithub,
    lattes: FaGraduationCap,
    whatsapp: FaWhatsapp,
    email: FaEnvelope,
} satisfies Record<SocialKey, typeof FaLinkedin>;

export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
    const Icon = ICONS[name];
    return <Icon className={className} aria-hidden="true" />;
}
