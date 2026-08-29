import React, {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { gsap } from 'gsap';
import { ModalContext } from '../../../context/ModalContext';
import { LanguageContext } from '../../../context/LanguageContext';
import type { TranslationKey } from '../../../types/i18n.types';
import {
  submitInquiry,
  INQUIRY_SUBMIT_ERROR,
  INQUIRY_SUBMIT_LOADING,
} from '../../../lib/submitInquiry';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ModalFormValues {
  name:     string;
  phone:    string;
  email:    string;
  interest: string;
}

const Modal: React.FC = () => {
  const { isOpen, closeModal } = useContext(ModalContext);
  const { t } = useContext(LanguageContext);

  const [visible,       setVisible]       = useState(false);
  const [animatingOut,  setAnimatingOut]  = useState(false);
  const [formValues,    setFormValues]    = useState<ModalFormValues>({ name: '', phone: '', email: '', interest: '' });
  const [formErrors,    setFormErrors]    = useState({ name: '', email: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting,    setSubmitting]    = useState(false);
  const [submitError,   setSubmitError]   = useState('');

  const modalRef    = useRef<HTMLDivElement>(null);
  const panelRef    = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const nameRef     = useRef<HTMLInputElement>(null);
  const emailRef    = useRef<HTMLInputElement>(null);

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resetForm = useCallback(() => {
    setFormValues({ name: '', phone: '', email: '', interest: '' });
    setFormErrors({ name: '', email: '' });
    setFormSubmitted(false);
    setSubmitting(false);
    setSubmitError('');
  }, []);

  // Mount modal in DOM when opening
  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      setAnimatingOut(false);
      document.querySelector('main')?.setAttribute('aria-hidden', 'true');
    }
  }, [isOpen]);

  // Animate open on mount (useLayoutEffect fires before browser paint, refs are valid)
  useLayoutEffect(() => {
    if (!panelRef.current || !backdropRef.current || reduced) return;
    const pt = gsap.fromTo(
      panelRef.current,
      { y: 30, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
    );
    const bt = gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3 }
    );
    return () => {
      pt.kill();
      bt.kill();
    };
  }, []); // Runs once on mount — component only mounts when visible=true

  // Animate close when isOpen becomes false
  useEffect(() => {
    if (isOpen || !visible || animatingOut) return;
    setAnimatingOut(true);

    const hide = () => {
      setVisible(false);
      setAnimatingOut(false);
      document.querySelector('main')?.removeAttribute('aria-hidden');
      resetForm();
    };

    if (!reduced && panelRef.current && backdropRef.current) {
      gsap.to(panelRef.current,    { y: 20, opacity: 0, scale: 0.97, duration: 0.3, ease: 'power2.in' });
      gsap.to(backdropRef.current, { opacity: 0, duration: 0.25, onComplete: hide });
    } else {
      hide();
    }
  }, [isOpen, visible, animatingOut, reduced, resetForm]);

  // Focus trap + keyboard
  useEffect(() => {
    if (!visible || !modalRef.current) return;
    const modal = modalRef.current;

    const focusable = Array.from(
      modal.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    focusable[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {
        const first = focusable[0];
        const last  = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
        } else {
          if (document.activeElement === last)  { e.preventDefault(); first?.focus(); }
        }
      }
    };

    modal.addEventListener('keydown', onKeyDown);
    return () => modal.removeEventListener('keydown', onKeyDown);
  }, [visible, closeModal]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
    if (name === 'name'  && formErrors.name)  setFormErrors(prev => ({ ...prev, name: '' }));
    if (name === 'email' && formErrors.email) setFormErrors(prev => ({ ...prev, email: '' }));
  };

  // Validate, then submit to the Google Form endpoint (shared logic).
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return; // prevent double submission

    const newErrors = { name: '', email: '' };
    let valid = true;

    if (!formValues.name.trim()) {
      newErrors.name = t('form.err.name' as TranslationKey) || 'Please enter your name.';
      valid = false;
    }
    if (!EMAIL_RE.test(formValues.email.trim())) {
      newErrors.email = t('form.err.email' as TranslationKey) || 'Please enter a valid email.';
      valid = false;
    }

    setFormErrors(newErrors);
    if (!valid) {
      if (!formValues.name.trim()) nameRef.current?.focus();
      else emailRef.current?.focus();
      return;
    }

    setSubmitError('');
    setSubmitting(true);
    try {
      await submitInquiry({
        name:     formValues.name.trim(),
        phone:    formValues.phone.trim(),
        email:    formValues.email.trim(),
        category: formValues.interest,
      });
      setFormSubmitted(true);
    } catch {
      setSubmitError(INQUIRY_SUBMIT_ERROR);
    } finally {
      setSubmitting(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      ref={modalRef}
      id="inquiry-modal"
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div
        ref={backdropRef}
        className="modal__backdrop"
        tabIndex={-1}
        onClick={closeModal}
      />
      <div ref={panelRef} className="modal__panel">
        <button
          className="modal__close"
          aria-label="Close enquiry form"
          id="modal-close"
          onClick={closeModal}
        >
          <span aria-hidden="true">✕</span>
        </button>

        <div className="modal__scroll">
          <p className="modal__eyebrow">{t('inquiry.label' as TranslationKey)}</p>
          <h2
            id="modal-heading"
            className="modal__heading"
            dangerouslySetInnerHTML={{ __html: t('modal.heading' as TranslationKey) }}
          />
          <p className="modal__sub">{t('modal.sub' as TranslationKey)}</p>

          {formSubmitted ? (
            <div className="form-success modal-success" aria-live="polite">
              <div className="form-success__inner">
                <span className="form-success__icon" aria-hidden="true">✦</span>
                <h3 className="form-success__title">
                  {t('form.success.title' as TranslationKey)}
                </h3>
                <p className="form-success__text">
                  {t('form.success.text' as TranslationKey)}
                </p>
              </div>
            </div>
          ) : (
            <form
              className="inquiry-form inquiry-form--modal"
              id="modal-form"
              noValidate
              aria-label="Enquiry modal form"
              onSubmit={handleSubmit}
            >
              <div className="form-group">
                <label htmlFor="m-field-name">
                  <span>{t('form.name' as TranslationKey)}</span>{' '}
                  <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  type="text"
                  id="m-field-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={t('form.name.ph' as TranslationKey)}
                  aria-describedby="m-err-name"
                  className={formErrors.name ? 'is-invalid' : undefined}
                  value={formValues.name}
                  onChange={onChange}
                />
                <span className="form-error" id="m-err-name" aria-live="polite" role="alert">
                  {formErrors.name}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="m-field-email">
                  <span>{t('form.email' as TranslationKey)}</span>{' '}
                  <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  type="email"
                  id="m-field-email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder={t('form.email.ph' as TranslationKey)}
                  aria-describedby="m-err-email"
                  className={formErrors.email ? 'is-invalid' : undefined}
                  value={formValues.email}
                  onChange={onChange}
                />
                <span className="form-error" id="m-err-email" aria-live="polite" role="alert">
                  {formErrors.email}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="m-field-phone">
                  {t('form.phone' as TranslationKey)}
                </label>
                <input
                  type="tel"
                  id="m-field-phone"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+995 555 000 000"
                  value={formValues.phone}
                  onChange={onChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="m-field-interest">
                  {t('form.interest' as TranslationKey)}
                </label>
                <select
                  id="m-field-interest"
                  name="interest"
                  value={formValues.interest}
                  onChange={onChange}
                >
                  <option value="">{t('form.interest.ph' as TranslationKey)}</option>
                  {/* Room-count labels live under form.interest.* — the old
                      res.tab.1bed/…/penthouse keys were removed in the variants
                      refactor and rendered as raw key strings here. */}
                  <option value="1bed">{t('form.interest.1room' as TranslationKey)}</option>
                  <option value="2bed">{t('form.interest.2room' as TranslationKey)}</option>
                  <option value="3bed">{t('form.interest.3room' as TranslationKey)}</option>
                  <option value="undecided">{t('form.interest.undecided' as TranslationKey)}</option>
                </select>
              </div>

              {submitError && (
                <p className="form-error" role="alert" aria-live="assertive">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                className="btn btn--primary form-submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                <span className="form-submit__label">
                  {submitting ? INQUIRY_SUBMIT_LOADING : t('form.submit' as TranslationKey)}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
