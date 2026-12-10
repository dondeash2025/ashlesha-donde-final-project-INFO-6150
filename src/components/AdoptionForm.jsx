
import { useState } from 'react';

function AdoptionForm({ selectedPet, onSubmitApplication }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    housing: '',
    experience: '',
    reason: ''
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ''
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a 10-digit phone number.';
    }

    if (!formData.housing) {
      newErrors.housing = 'Please select your housing type.';
    }

    if (!formData.experience) {
      newErrors.experience = 'Please select your experience.';
    }

    if (formData.reason.trim().length < 20) {
      newErrors.reason =
        'Please provide at least 20 characters.';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmitApplication({
      ...formData,
      petName: selectedPet.name
    });
  }

  return (
    <section className="adoption-form-section">
      <h2>Adoption Application</h2>

      <p>
        Complete the following form to express your
        interest in adopting {selectedPet.name}.
        All fields are required.
      </p>

      <p className="demo-notice">
  This is a sample adoption form. Please use sample information.
</p>

      <form
        className="adoption-form"
        onSubmit={handleSubmit}
        noValidate
      >
        {Object.values(errors).some(Boolean) && (
          <p className="form-error-summary" role="alert">
            Please correct the errors below before submitting.
          </p>
        )}

        <div className="form-field">
          <label htmlFor="full-name">Full name</label>

          <input
            id="full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? 'name-error' : undefined
            }
          />

          {errors.fullName && (
            <p className="field-error" id="name-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? 'email-error' : undefined
            }
          />

          {errors.email && (
            <p className="field-error" id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone number</label>

          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            value={formData.phone}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? 'phone-error' : undefined
            }
          />

          {errors.phone && (
            <p className="field-error" id="phone-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="selected-pet">
            Selected companion
          </label>

          <input
            id="selected-pet"
            type="text"
            value={selectedPet.name}
            readOnly
          />
        </div>

        <div className="form-field">
          <label htmlFor="housing">Housing type</label>

          <select
            id="housing"
            name="housing"
            value={formData.housing}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.housing)}
            aria-describedby={
              errors.housing ? 'housing-error' : undefined
            }
          >
            <option value="">Select housing type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Condominium">Condominium</option>
            <option value="Other">Other</option>
          </select>

          {errors.housing && (
            <p className="field-error" id="housing-error">
              {errors.housing}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="experience">
            Previous pet ownership experience
          </label>

          <select
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.experience)}
            aria-describedby={
              errors.experience ? 'experience-error' : undefined
            }
          >
            <option value="">Select your experience</option>
            <option value="First-time pet owner">
              First-time pet owner
            </option>
            <option value="Previously owned a pet">
              Previously owned a pet
            </option>
            <option value="Currently own a pet">
              Currently own a pet
            </option>
          </select>

          {errors.experience && (
            <p className="field-error" id="experience-error">
              {errors.experience}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="reason">
            Why would you like to adopt this pet?
          </label>

          <textarea
            id="reason"
            name="reason"
            rows="5"
            value={formData.reason}
            onChange={handleChange}
            required
            minLength={20}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={
              errors.reason ? 'reason-error' : 'reason-help'
            }
          />

          <p id="reason-help" className="field-help">
            Please enter at least 20 characters.
          </p>

          {errors.reason && (
            <p className="field-error" id="reason-error">
              {errors.reason}
            </p>
          )}
        </div>

        <button className="submit-application" type="submit">
          Submit Application
        </button>
      </form>
    </section>
  );
}

export default AdoptionForm;
