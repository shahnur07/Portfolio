import { profileData, projectsData, skillsData } from '../data/portfolioData';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${profileData.email}`;

/**
 * Fetches portfolio content from a custom backend (e.g. a serverless API
 * backed by Neon Postgres) when VITE_PORTFOLIO_API_URL is configured,
 * gracefully falling back to local data in src/data/portfolioData.js.
 */
export async function fetchPortfolioContent() {
  const apiUrl = import.meta.env.VITE_PORTFOLIO_API_URL?.trim();
  if (!apiUrl) {
    return {
      skills: skillsData,
      projects: projectsData,
      source: 'local',
    };
  }

  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`Portfolio API returned ${response.status}`);
    }
    const payload = await response.json();
    return {
      skills: Array.isArray(payload.skills) ? payload.skills : skillsData,
      projects: Array.isArray(payload.projects) ? payload.projects : projectsData,
      source: 'api',
    };
  } catch {
    return {
      skills: skillsData,
      projects: projectsData,
      source: 'local',
    };
  }
}

/**
 * Submits a contact form message.
 * When VITE_CONTACT_API_URL is set (for example, a Neon-backed /api/contact endpoint),
 * it sends JSON there; otherwise it uses FormSubmit directly.
 */
export async function submitContactMessage({ name, email, message }) {
  const customEndpoint = import.meta.env.VITE_CONTACT_API_URL?.trim();

  if (customEndpoint) {
    const response = await fetch(customEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ name, email, message }),
    });

    if (!response.ok) {
      throw new Error('Failed to send message via custom API.');
    }

    return response.json().catch(() => ({ ok: true }));
  }

  const formData = new FormData();
  formData.append('name', name);
  formData.append('email', email);
  formData.append('message', message);
  formData.append('_captcha', 'false');
  formData.append('_subject', 'New Portfolio Message!');
  formData.append('_template', 'table');

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Oops! There was a problem submitting your form.');
  }

  return response.json().catch(() => ({ ok: true }));
}
