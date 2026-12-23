# Steph Asauskas | Portfolio

**Live site:** coming soon

## Why I built it
I wanted one place where recruiters and clients can see what I build, who it's for, and how I built it, and a project that let me practice a full build from start to finish: React frontend, Django REST backend, tests, and deployment.

## What it does
- **Featured projects:** cards for Claim²Away and STAR Civilian, with a tag, logo, audience, what I built, a live link or demo video, and an expandable case study.
- **Content managed in Django admin:** project cards come from the API, so I can edit them without changing code. The frontend keeps a built-in copy, so the page still loads instantly if the server is asleep.
- **About page:** my story, with photos.
- **Blog:** posts written in Markdown in Django admin, with drafts hidden until published.
- **Contact form:** messages saved in admin, protected by a hidden bot trap and a rate limit.
- **Résumé link:** always points to the newest PDF uploaded in admin.
- **Privacy-friendly click tracking:** counts clicks on the résumé, GitHub, LinkedIn, and live-app links. It stores only which link and when: no names, IP addresses, or cookies.
- **Accessible by design:** keyboard focus outlines, labeled form fields, screen-reader-friendly toggles and menu, and respect for reduced-motion settings.

## Screenshots
| Home | About |
|---|---|
| ![Home](docs/01-home.png) | ![About](docs/02-about.png) |

| Blog | Contact |
|---|---|
| ![Blog](docs/03-blog.png) | ![Contact](docs/04-contact.png) |

## Tech stack
| Layer | Tools |
|---|---|
| Frontend | React (Vite), React Router, react-markdown |
| Backend | Django, Django REST Framework, django-cors-headers |
| Database | SQLite (local); PostgreSQL planned for production |
| Config | python-dotenv (`backend/.env`) |
| Testing | Django / DRF `APITestCase` |

## API endpoints
All endpoints are public. Writes are limited to the contact form and click tracking, and both are rate limited.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects/` | Published project cards, in order |
| POST | `/api/contact/` | Send a message (bot trap, 5 per hour) |
| POST | `/api/clicks/` | Record one link click (60 per hour) |
| GET | `/api/resume/` | Newest résumé PDF of each kind, or `null` |
| GET | `/api/posts/` | Published blog posts, newest first |
| GET | `/api/posts/<slug>/` | One published post (drafts return 404) |

## Data model
| Model | Key fields |
|---|---|
| Project | title, tag, audience, built, link, link_text, video, order, is_published |
| ContactMessage | name (optional), email, message, created_at, is_read |
| LinkClick | link (résumé, GitHub, LinkedIn, Claim²Away), clicked_at |
| Resume | kind (display or print), file (PDF only), uploaded_at |
| Post | title, slug, summary, body (Markdown), published_at, is_published |

## Project structure
```text
.                            project root
├── backend/                 Django project (portfolio_proj)
│   ├── content/             models, API views, admin, tests
│   ├── portfolio_proj/      settings and URLs
│   ├── .env.example         every required environment variable
│   └── requirements.txt
├── frontend/                React app (Vite)
│   ├── public/              resume.pdf (backup copy), favicon
│   ├── src/
│   │   ├── pages/           Home, About, Blog, BlogPost
│   │   ├── components/      ProjectCard, CaseStudy, Links, ContactForm, NavMenu
│   │   ├── data/            projects.js (backup project content)
│   │   ├── assets/          logos and photos
│   │   └── track.js         click tracking
│   └── index.html
└── docs/                    screenshots
```

## Getting started
Prerequisites:
- Python 3.12 or newer
- Node.js 20.19+ or 22.12+
- Git

1. **Clone the repo.** Run in your terminal, wherever you keep projects:
```bash
git clone https://github.com/activedutymodel/portfolio.git
cd portfolio
```

2. **Set up the backend.** Run from the project root:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Open `backend/.env` and fill in the values:

| Variable | What it is |
|---|---|
| `DJANGO_SECRET_KEY` | A long random string. Generate one with the command below. |
| `DJANGO_DEBUG` | `True` for local development, `False` in production |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated, e.g. `localhost,127.0.0.1` |

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Wrap the key in single quotes in `.env`. Never commit `.env`; only `.env.example` belongs in Git.

3. **Create the database and an admin user:**
```bash
python manage.py migrate
python manage.py createsuperuser
```

4. **Start Django.** Keep this terminal open:
```bash
python manage.py runserver
```
Admin: http://localhost:8000/admin

5. **Start React in a second terminal:**
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

6. **Try it out.** Add projects, a blog post, and a résumé in Django admin, then refresh the site.

## Running tests
23 backend tests cover projects, the contact form (validation, bot trap, rate limit), click tracking, résumé uploads, and blog posts (drafts stay hidden).

Run in `backend/` with the venv active:
```bash
python manage.py test content
```

## Security and privacy notes
- Secrets live in `backend/.env`, never in the code. `DEBUG` defaults to off.
- The public can only read content. Creating projects, posts, and résumés happens in Django admin.
- The contact form uses a hidden trap field and a rate limit. Bots get a normal "success" response, so they can't tell they were caught.
- Click tracking stores no personal data.
- Résumé uploads accept PDFs only.
- Markdown in blog posts is rendered without raw HTML, so nothing in a post can run as code.

## Upcoming features
- Deployment, with PostgreSQL in production
- S3 storage for uploaded résumés
- Email alerts for new contact messages
- A Claim²Away demo video and screenshot
- A printer-friendly résumé with a QR code to this site

## AI disclosure
AI tools were used during development. Materially AI-assisted code is disclosed in commit messages and pull request descriptions.

## About
Built by Steph Asauskas, U.S. Marine Corps veteran (Sergeant) and Code Platoon Full-Stack Software Engineering graduate.
