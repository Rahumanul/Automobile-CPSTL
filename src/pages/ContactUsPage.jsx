import { useState } from 'react';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiChevronDown,
  FiAlertCircle,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';

export default function ContactUsPage() {
  const { t } = useLanguage();
  const { addInquiry } = useFeedback();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    addInquiry(form);
    setSent(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="page-hero-compact">
        <h3 className="fw-bold mb-1">{t.contact.title}</h3>
        <p className="mb-0 small opacity-75">{t.contact.subtitle}</p>
      </div>

      <div className="row g-4">
        {/* Contact Directory */}
        <div className="col-lg-5 d-flex flex-column gap-3">
          <div className="corp-card">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.contact.infoTitle}
              </h6>
            </div>
            <div className="corp-card-body d-flex flex-column gap-4">
              <div>
                <h6 className="fw-bold mb-2" style={{ color: 'var(--cpstl-navy)' }}>
                  {t.contact.headOfficeTitle}
                </h6>
                <div className="small text-secondary d-flex align-items-start gap-2 mb-1">
                  <FiMapPin className="flex-shrink-0 mt-1 text-primary" />
                  <span>{t.contact.headOfficeAddr}</span>
                </div>
                <div className="small text-secondary d-flex align-items-center gap-2 mb-1">
                  <FiPhone className="flex-shrink-0 text-primary" />
                  <span>+94 11 257 2300 / Ext. 4410</span>
                </div>
                <div className="small text-secondary d-flex align-items-center gap-2">
                  <FiMail className="flex-shrink-0 text-primary" />
                  <span>automobile@cpstl.lk</span>
                </div>
              </div>

              <hr className="my-0" />

              <div>
                <h6 className="fw-bold mb-2" style={{ color: 'var(--cpstl-navy)' }}>
                  {t.contact.muthuTitle}
                </h6>
                <div className="small text-secondary d-flex align-items-start gap-2 mb-1">
                  <FiMapPin className="flex-shrink-0 mt-1 text-primary" />
                  <span>{t.contact.muthuAddr}</span>
                </div>
                <div className="small text-secondary d-flex align-items-center gap-2 mb-1">
                  <FiPhone className="flex-shrink-0 text-primary" />
                  <span>+94 11 294 7820 / Ext. 2250</span>
                </div>
                <div className="small text-secondary d-flex align-items-center gap-2">
                  <FiMail className="flex-shrink-0 text-primary" />
                  <span>mtw.auto@cpstl.lk</span>
                </div>
              </div>

              <hr className="my-0" />

              <div className="p-3 rounded-3 border" style={{ background: '#fff5f5', borderColor: '#fecaca' }}>
                <div className="small fw-bold text-danger d-flex align-items-center gap-2 mb-1">
                  <FiAlertCircle /> {t.contact.emergencyTitle}
                </div>
                <div className="fw-bold fs-5 text-dark">+94 11 257 2499</div>
                <div className="small text-muted">Hotline for bowser &amp; fleet roadside recovery</div>
              </div>

              <div className="d-flex align-items-start gap-2 small text-secondary">
                <FiClock className="flex-shrink-0 mt-1 text-warning-emphasis" />
                <div>
                  <strong className="text-dark d-block">{t.contact.hoursLabel}</strong>
                  {t.contact.hoursVal}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="col-lg-7">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.contact.formTitle}
              </h6>
            </div>
            <div className="corp-card-body p-4">
              {sent && (
                <div className="alert alert-success d-flex align-items-center gap-2 mb-4">
                  <FiCheckCircle size={18} />
                  <span>{t.contact.inquirySent}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">
                    {t.forms.fullName} <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">
                    {t.forms.email} <span className="text-danger">*</span>
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.lk"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.forms.phone}</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="07X-XXXXXXX"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">{t.contact.subject}</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="Workshop inquiry, feedback follow-up..."
                  />
                </div>
                <div className="col-12">
                  <label className="form-label">
                    {t.contact.message} <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className="form-control"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="How can our Automobile Function assist you?"
                  />
                </div>
                <div className="col-12 d-flex justify-content-end pt-2">
                  <button
                    type="submit"
                    className="btn btn-cpstl-primary px-4 d-inline-flex align-items-center gap-2"
                  >
                    <FiSend /> {t.contact.sendBtn}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="corp-card">
        <div className="corp-card-header">
          <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
            {t.contact.faqTitle}
          </h6>
        </div>
        <div className="corp-card-body d-flex flex-column gap-2">
          {t.contact.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="border rounded-3 overflow-hidden">
                <button
                  type="button"
                  className="btn w-100 text-start d-flex justify-content-between align-items-center p-3 bg-light fw-semibold"
                  style={{ color: 'var(--cpstl-navy)', borderRadius: 0 }}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <FiChevronDown
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
                {isOpen && (
                  <div className="p-3 bg-white small text-secondary border-top">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
