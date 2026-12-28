// contact page
import React, { useState } from 'react';
import { STORE_EMAIL } from '../data/contact';
import { useSettings } from '../Settings';
import PageHeading from '../components/PageHeading';

const whatsapp = 'https://wa.me/201000376157';
const EMPTY = { name: '', email: '', message: '' };

function ContactPage() {
  const { t } = useSettings();
  const [channel, setChannel] = useState('email');
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';

  const update = (field) => (event) => {
    setStatus('idle');
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    setStatus('idle');
    const found = {};
    if (form.name.trim().length < 3) found.name = 'Please write your name.';
    if (channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) found.email = 'Please write a valid email address.';
    if (form.message.trim().length < 10) found.message = 'Tell us a little more, at least 10 characters.';
    setErrors(found);

    if (Object.keys(found).length > 0) return;

    if (channel === 'whatsapp') {
      const text = encodeURIComponent(form.name.trim() + '\n\n' + form.message.trim());
      window.location.href = `${whatsapp}?text=${text}`;
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${STORE_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim()
        })
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') {
        const needsActivation = /needs activation|needs to be activated/i.test(result.message);
        setStatus(needsActivation ? 'inactive' : 'error');
        return;
      }
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHeading title={t("Contact Us")} crumb={t("Contact")} />

      <section className="section contact-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-12">
              <div className="section-heading">
                <h6>{t("Contact")}</h6>
                <h2>
                  {t("Talk to")} <em>{t("us")}</em>
                </h2>
              </div>
              <p>
                {t("Questions about a size, a fabric or a delivery date? Send us a message and we answer the same day, every day between 10am and 8pm.")}
              </p>

              <div className="item phone">
                <img src={process.env.PUBLIC_URL + '/assets/images/phone-icon.png'} alt="" />
                <h6>
                  <span>{t("WhatsApp")}</span>
                  <br />
                  <a dir="ltr" href={whatsapp}>+20 100 037 6157</a>
                </h6>
              </div>

              <div className="item email">
                <img src={process.env.PUBLIC_URL + '/assets/images/email-icon.png'} alt="" />
                <h6>
                  <span>{t("Email")}</span>
                  <br />
                  <a dir="ltr" href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a>
                </h6>
              </div>
            </div>

            <div className="col-lg-7 col-md-12">
              <form id="contact-form" onSubmit={handleSubmit} noValidate>
                <fieldset className="contact-method">
                  <legend>{t("Send via")}</legend>
                  {['whatsapp', 'email'].map((method) => (
                    <label key={method}>
                      <input
                        type="radio"
                        name="channel"
                        value={method}
                        checked={channel === method}
                        disabled={sending}
                        onChange={() => {
                          setChannel(method);
                          setStatus('idle');
                        }}
                      />
                      {method === 'whatsapp' ? t("WhatsApp") : t("Email")}
                    </label>
                  ))}
                </fieldset>

                <div className="row">
                  <div className="col-lg-12">
                    <label htmlFor="contact-name">{t("Full name")}</label>
                    <input
                      id="contact-name" disabled={sending}
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      className={errors.name ? 'has-error' : ''}
                      placeholder={t("Your name")}
                    />
                    {errors.name && <span className="field-error">{t(errors.name)}</span>}
                  </div>

                  {channel === 'email' && (
                    <div className="col-lg-12">
                      <label htmlFor="contact-email">{t("Email address")}</label>
                      <input
                        id="contact-email" disabled={sending}
                        dir="ltr"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        className={errors.email ? 'has-error' : ''}
                        placeholder="you@example.com"
                      />
                      {errors.email && <span className="field-error">{t(errors.email)}</span>}
                    </div>
                  )}

                  <div className="col-lg-12">
                    <label htmlFor="contact-message">{t("Message")}</label>
                    <textarea
                      id="contact-message" disabled={sending}
                      dir="auto"
                      name="message"
                      value={form.message}
                      onChange={update('message')}
                      className={errors.message ? 'has-error' : ''}
                      placeholder={t("How can we help?")}
                    ></textarea>
                    {errors.message && <span className="field-error">{t(errors.message)}</span>}
                  </div>
                </div>

                <button type="submit" disabled={sending}>
                  {sending ? t('Sending…') : t('Send')}
                </button>
                {status === 'sent' && <p role="status">{t('Message submitted successfully.')}</p>}
                {status === 'inactive' && (
                  <p role="alert">{t('Email is awaiting activation. Please use WhatsApp for now.')}</p>
                )}
                {status === 'error' && (
                  <p role="alert">{t('Could not send. Please retry or use WhatsApp.')}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
