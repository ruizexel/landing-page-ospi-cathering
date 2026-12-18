import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import {
  appendLead,
  encodeLeadForUrl,
  type CrmLead,
  type NewLeadInput,
} from "@/lib/ospina-crm";

const EVENT_TYPES = ["Boda", "Evento corporativo", "Cumpleaños", "15 años", "Celebración privada", "Otro"];
const ZONES = ["Norte", "Sur", "Centro", "Occidente", "Propiedad propia", "Otra"];

const initial: NewLeadInput = {
  name: "",
  email: "",
  phone: "",
  eventType: "Boda",
  eventDate: "",
  guests: 50,
  zone: "Centro",
  venue: "",
  message: "",
};

type Errors = Partial<Record<keyof NewLeadInput, string>>;

function validate(values: NewLeadInput): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Escribe tu nombre o el de la empresa.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Escribe un correo válido.";
  if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Escribe un teléfono o WhatsApp válido.";
  if (!values.eventDate) errors.eventDate = "Elige la fecha de tu evento.";
  else if (values.eventDate < new Date().toISOString().slice(0, 10)) errors.eventDate = "La fecha debe ser futura.";
  if (!Number.isFinite(values.guests) || values.guests < 1) errors.guests = "Indica al menos 1 invitado.";
  if (!values.zone) errors.zone = "Elige una zona.";
  if (values.message.length > 600) errors.message = "Máximo 600 caracteres.";
  return errors;
}

function crmLink(lead: CrmLead) {
  const configured = (import.meta.env.VITE_CRM_URL as string | undefined)?.trim();
  const base = (configured || "/crm").replace(/\/+$/, "");
  return `${base}/?lead=${encodeLeadForUrl(lead)}`;
}

export default function ContactForm() {
  const [values, setValues] = useState<NewLeadInput>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<CrmLead | null>(null);
  const [storageError, setStorageError] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sent) heading.current?.focus();
  }, [sent]);

  const update = <K extends keyof NewLeadInput>(key: K, value: NewLeadInput[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`ospi-field-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    try {
      const lead = appendLead(values);
      setSent(lead);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  };

  if (sent) {
    return (
      <div className="ospi-form-card ospi-form-success" role="status" aria-live="polite">
        <span className="ospi-success-icon" aria-hidden="true"><Check size={30} strokeWidth={1.4} /></span>
        <h3 ref={heading} tabIndex={-1}>¡Recibimos tu solicitud!</h3>
        <p>Gracias, {sent.name.split(" ")[0]}. Tu cotización quedó registrada con la referencia <strong>{sent.id}</strong>. El equipo de Ospina Catering la revisará y te contactará al {sent.email}.</p>
        <div className="ospi-success-actions">
          <a href={crmLink(sent)} className="ospi-button" target="_blank" rel="noreferrer">Ver en el CRM<ArrowUpRight size={18} aria-hidden="true" /></a>
          <button type="button" className="ospi-quote" onClick={() => { setSent(null); setValues(initial); }}>Enviar otra cotización<RotateCcw size={16} aria-hidden="true" /></button>
        </div>
        <p className="ospi-form-note">Los datos se guardan en este navegador y se envían al panel interno del CRM.</p>
      </div>
    );
  }

  const field = (key: keyof NewLeadInput, label: string, control: ReactNode, className = "") => (
    <div className={`ospi-field ${className} ${errors[key] ? "has-error" : ""}`}>
      <label htmlFor={`ospi-field-${key}`}>{label}</label>
      {control}
      {errors[key] && <span className="ospi-field-error" id={`ospi-error-${key}`}>{errors[key]}</span>}
    </div>
  );

  return (
    <form className="ospi-form-card" onSubmit={submit} noValidate aria-label="Formulario de cotización">
      <div className="ospi-form-grid">
        {field("name", "Nombre o empresa", <input id="ospi-field-name" value={values.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" placeholder="Tu nombre" aria-invalid={!!errors.name} aria-describedby={errors.name ? "ospi-error-name" : undefined} />)}
        {field("email", "Correo electrónico", <input id="ospi-field-email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" placeholder="tu@correo.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "ospi-error-email" : undefined} />)}
        {field("phone", "Teléfono o WhatsApp", <input id="ospi-field-phone" type="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} autoComplete="tel" placeholder="+57 300 000 0000" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "ospi-error-phone" : undefined} />)}
        {field("eventType", "Tipo de evento", <select id="ospi-field-eventType" value={values.eventType} onChange={(event) => update("eventType", event.target.value)}>{EVENT_TYPES.map((type) => <option key={type}>{type}</option>)}</select>)}
        {field("eventDate", "Fecha del evento", <input id="ospi-field-eventDate" type="date" value={values.eventDate} min={new Date().toISOString().slice(0, 10)} onChange={(event) => update("eventDate", event.target.value)} aria-invalid={!!errors.eventDate} aria-describedby={errors.eventDate ? "ospi-error-eventDate" : undefined} />)}
        {field("guests", "Número de invitados", <input id="ospi-field-guests" type="number" min={1} max={5000} value={values.guests} onChange={(event) => update("guests", Number(event.target.value))} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? "ospi-error-guests" : undefined} />)}
        {field("zone", "Zona del evento", <select id="ospi-field-zone" value={values.zone} onChange={(event) => update("zone", event.target.value)}>{ZONES.map((zone) => <option key={zone}>{zone}</option>)}</select>)}
        {field("venue", "Lugar (opcional)", <input id="ospi-field-venue" value={values.venue} onChange={(event) => update("venue", event.target.value)} placeholder="Finca, salón, casa…" />)}
        {field("message", "Cuéntanos tu idea (opcional)", <textarea id="ospi-field-message" rows={3} value={values.message} onChange={(event) => update("message", event.target.value)} placeholder="Menú, temática, horarios, detalles especiales…" aria-invalid={!!errors.message} aria-describedby={errors.message ? "ospi-error-message" : undefined} />, "ospi-field-wide")}
      </div>
      {storageError && <p className="ospi-field-error" role="alert">No se pudo guardar la solicitud en este navegador. Revisa la configuración de privacidad e inténtalo de nuevo.</p>}
      <div className="ospi-form-actions">
        <button type="submit" className="ospi-button">Enviar solicitud<ArrowUpRight size={18} aria-hidden="true" /></button>
        <p className="ospi-form-note">Al enviar, tus datos se registran en el CRM interno de Ospina Catering.</p>
      </div>
    </form>
  );
}
