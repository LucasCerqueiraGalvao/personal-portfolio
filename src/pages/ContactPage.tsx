import { motion } from "framer-motion";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ContactAnchors } from "../components/social-icons/SocialAnchorsProvider";
import { SocialIcon } from "../components/social-icons/SocialIcon";
import { profile, SOCIAL_LINKS } from "../content/profile";
import { useLang } from "../hooks/useLang";
import { usePageMeta } from "../hooks/usePageMeta";
import { riseIn, stagger } from "../utils/motion";

const PUBLIC_WEB3FORMS_ACCESS_KEY = "96cd8c5e-7543-4f84-84c9-b986977f1fac";
const VULNERABILITY_DISCLOSURE_MESSAGE =
    "Congratulations, you found the vulnerability. It is not a technical error; it was placed here on purpose.";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormState = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "success" | "error";

function useLocalTime(timeZone: string) {
    const format = useMemo(
        () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }),
        [timeZone]
    );
    const [time, setTime] = useState(() => format.format(new Date()));

    useEffect(() => {
        const id = window.setInterval(() => setTime(format.format(new Date())), 15_000);
        return () => window.clearInterval(id);
    }, [format]);

    return time;
}

function ContactPage() {
    const { t } = useLang();
    usePageMeta(t("nav.contact"), t("contact.lede"));
    const time = useLocalTime(profile.timeZone);
    const [values, setValues] = useState<FormState>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [status, setStatus] = useState<Status>("idle");

    useEffect(() => {
        console.info(VULNERABILITY_DISCLOSURE_MESSAGE);
    }, []);

    function validate(form: FormState) {
        const next: Partial<Record<keyof FormState, string>> = {};
        if (form.name.length < 2) next.name = t("contact.validation.nameMin");
        else if (form.name.length > 50) next.name = t("contact.validation.nameMax");
        if (!EMAIL_PATTERN.test(form.email)) next.email = t("contact.validation.emailInvalid");
        if (form.message.length < 5) next.message = t("contact.validation.messageMin");
        else if (form.message.length > 1000) next.message = t("contact.validation.messageMax");
        return next;
    }

    async function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data: FormState = {
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
        };
        const invalid = validate(data);

        if (Object.keys(invalid).length > 0) {
            setErrors(invalid);
            return;
        }

        setErrors({});
        setStatus("sending");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: PUBLIC_WEB3FORMS_ACCESS_KEY,
                    subject: `Portfolio · ${data.name}`,
                    from_name: "Portfolio",
                    ...data,
                }),
            });
            const result = (await response.json()) as { success?: boolean };
            if (!response.ok || !result.success) throw new Error("Web3Forms rejected the message");
            setStatus("success");
            setValues({ name: "", email: "", message: "" });
        } catch {
            setStatus("error");
        }
    }

    function field(name: keyof FormState) {
        return {
            id: `c-${name}`,
            name,
            value: values[name],
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? `c-${name}-error` : undefined,
            onChange: (event: { target: { value: string } }) => {
                setValues((current) => ({ ...current, [name]: event.target.value }));
                if (status !== "idle" && status !== "sending") setStatus("idle");
            },
        };
    }

    return (
        <div className="flex flex-1 bg-[radial-gradient(ellipse_50%_60%_at_15%_100%,rgb(var(--glow-rgb)/var(--glow-bg))_0%,transparent_70%)]">
            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-start gap-12 px-5 pb-20 pt-12 md:gap-16 md:px-8 md:pt-20">
                <motion.div
                    className="flex min-w-0 flex-[1_1_420px] flex-col gap-7"
                    initial="hidden"
                    animate="show"
                    variants={stagger(0.06)}
                >
                    <motion.span variants={riseIn} className="eyebrow flex items-center gap-2.5">
                        <span aria-hidden="true" className="size-[7px] rounded-full bg-signal shadow-[0_0_8px_rgb(255_0_0/var(--glow-shadow))]" />
                        {time} · {profile.location} · UTC−3
                    </motion.span>
                    <motion.h1 variants={riseIn} className="m-0 font-display text-[48px] font-normal leading-[1.02] tracking-[-0.02em] md:text-[64px]">
                        {t("contact.title")}
                    </motion.h1>
                    <motion.p variants={riseIn} className="m-0 max-w-[440px] text-lg leading-relaxed text-graphite">
                        {t("contact.lede")}
                    </motion.p>

                    <ContactAnchors />

                    <motion.ul variants={stagger(0.05)} className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                        {SOCIAL_LINKS.map((link) => (
                            <motion.li key={link.key} variants={riseIn}>
                                <a
                                    href={link.href}
                                    target={link.key === "email" ? undefined : "_blank"}
                                    rel="noreferrer"
                                    className="group flex items-center gap-3 rounded-[6px] border border-line bg-ink/60 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/50 hover:bg-furniture"
                                >
                                    <SocialIcon name={link.key} className="text-lg text-mist transition-colors group-hover:text-signal xl:hidden" />
                                    <span className="flex min-w-0 flex-col">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-graphite">{link.label}</span>
                                        <span className="truncate text-sm text-paper">{link.handle}</span>
                                    </span>
                                    <span className="ml-auto text-graphite transition-transform duration-300 group-hover:translate-x-1 group-hover:text-paper">
                                        ↗
                                    </span>
                                </a>
                            </motion.li>
                        ))}
                    </motion.ul>
                </motion.div>

                <motion.form
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] } }}
                    className="flex min-w-0 flex-[1_1_420px] flex-col gap-5 rounded-[8px] border border-line bg-furniture/90 p-6 shadow-[0_30px_80px_-40px_rgb(255_0_0/var(--glow-shadow))] backdrop-blur md:p-8"
                >
                    {(["name", "email", "message"] as const).map((name) => (
                        <div key={name} className="flex flex-col gap-2">
                            <label htmlFor={`c-${name}`} className="eyebrow">
                                {t(name === "email" ? "contact.email" : `contact.${name}`)}
                            </label>
                            {name === "message" ? (
                                <textarea {...field(name)} rows={5} className="field resize-y" />
                            ) : (
                                <input
                                    {...field(name)}
                                    type={name === "email" ? "email" : "text"}
                                    autoComplete={name}
                                    className="field"
                                />
                            )}
                            {errors[name] && (
                                <span id={`c-${name}-error`} className="font-mono text-xs text-signal">
                                    {errors[name]}
                                </span>
                            )}
                        </div>
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-graphite" aria-live="polite">
                            {status === "success"
                                ? t("contact.success")
                                : status === "error"
                                  ? t("contact.error")
                                  : t("contact.privacy")}
                        </span>
                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="min-h-11 rounded-full bg-paper px-[22px] text-sm font-medium text-ink transition-colors duration-200 hover:opacity-85 disabled:opacity-60"
                        >
                            {status === "sending" ? t("contact.sending") : t("contact.send")}
                        </button>
                    </div>
                </motion.form>
            </div>
        </div>
    );
}

export default ContactPage;
