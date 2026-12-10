
import { useState } from 'react';

const questions = [
  {
    id: 'adoption-process',
    question: 'How does the adoption process work?',
    answer:
      'Explore the available pets, select your preferred companion, and complete the sample adoption application on the Adoption page.'
  },
  {
    id: 'first-time-owner',
    question: 'Can I adopt a pet as a first-time owner?',
    answer:
      'Yes. First-time pet owners should research the needs of their chosen pet and prepare a safe, comfortable home before adopting.'
  },
  {
    id: 'apartment',
    question: 'Can I adopt a pet if I live in an apartment?',
    answer:
      'Many pets can live comfortably in apartments. Consider your available space, daily routine, exercise opportunities, and building pet policies.'
  },
  {
    id: 'preparation',
    question: 'What should I prepare before bringing a pet home?',
    answer:
      'Prepare food, fresh water, bedding, toys, appropriate grooming supplies, and a safe space. You should also arrange veterinary care.'
  },
  {
    id: 'change-companion',
    question: 'Can I change my selected companion?',
    answer:
      'Yes. Visit the Explore Pets page and select another pet. Your selection will automatically update on the Home and Adoption pages.'
  }
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(null);

  function toggleQuestion(id) {
    setOpenQuestion((previous) =>
      previous === id ? null : id
    );
  }

  return (
    <section className="faq-page">
      <div className="page-intro">
        <p className="eyebrow">We're here to help</p>

        <h1>Frequently Asked Questions</h1>

        <p>
          Find answers to common questions about choosing,
          preparing for, and welcoming your new companion.
        </p>
      </div>

      <div className="faq-accordion">
        {questions.map((item) => {
          const isOpen = openQuestion === item.id;

          return (
            <section className="faq-item" key={item.id}>
              <h2 className="faq-heading">
                <button
                  className="faq-question"
                  type="button"
                  id={`question-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`answer-${item.id}`}
                  onClick={() => toggleQuestion(item.id)}
                >
                  <span>{item.question}</span>

                  <span
                    className="faq-icon"
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h2>

              <div
                id={`answer-${item.id}`}
                className="faq-answer"
                role="region"
                aria-labelledby={`question-${item.id}`}
                hidden={!isOpen}
              >
                {isOpen && <p>{item.answer}</p>}
              </div>
            </section>
          );
        })}
      </div>

      <section className="faq-next-step">
        <h2>Ready to Meet Your New Companion?</h2>

        <p>
          Explore our pets and find a companion who
          matches your lifestyle.
        </p>

        <a className="faq-explore-link" href="#pets">
          Explore Available Pets
        </a>
      </section>
    </section>
  );
}

export default FAQ;
