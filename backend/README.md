# Evora Backend — Shareable Package

GitHub-ready Django REST API for the Evora event-management project.

## Run in VS Code

1. Clone or download this repository.
2. Open the `Evora_Backend_Shareable` folder in VS Code.
3. In VS Code press `Ctrl+Shift+B` (the one-click backend task), or double-click `RUN_BACKEND.bat`.
4. The API starts at `http://127.0.0.1:8000`.

The first run creates `.venv`, installs packages, and creates the SQLite database automatically. You need Python 3.10+ installed.

After starting, open `http://127.0.0.1:8000/` to use the human-friendly backend dashboard. It lets you visibly test signup, login/JWT, profile, event CRUD, booking, and my bookings.

### Easiest VS Code method

Open the folder and press **Ctrl+Shift+B**. It completes setup, migration, and server startup in one terminal. Open `http://127.0.0.1:8000/` once the terminal prints the server URL.

## Demo data for screenshots and report

After running setup once, double-click `CREATE_DEMO_DATA.bat`. It safely creates the following visible sample data:

- Event Manager: `manager@evora.demo` / `DemoPass123`
- Customer: `customer@evora.demo` / `DemoPass123`
- One wedding event and a confirmed customer booking

Open the dashboard, log in with each demo account, and capture the profile, events, and bookings outputs for the report.

### Django Admin page

To create the project admin account, double-click `CREATE_ADMIN.bat`, enter an email and password, then open `http://127.0.0.1:8000/admin/`. The admin page shows Users, Events, Bookings, Payments, AI data, Contact messages, and the saved remove/cancel history.

## VS Code debugger

Press `F5`, then choose **Run Evora Django Server**. Run `setup.ps1` once first to create `.venv`.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health/` | Check whether the backend is running |
| POST | `/api/signup/` | Create a customer or event-manager account |
| POST | `/api/login/` | Obtain JWT access and refresh tokens |
| GET | `/api/profile/` | Current user profile |
| GET / POST | `/api/events/` | List events / create an event (manager only) |
| GET / PUT / PATCH / DELETE | `/api/events/{id}/` | View or manage an event |
| POST | `/api/register/` | Book an event |
| GET | `/api/my-bookings/` | Current user's bookings |
| DELETE | `/api/my-bookings/{id}/cancel/` | Cancels a booking while preserving it and its history |
| POST | `/api/checkout/` | Create confirmed booking and visible payment receipt |
| GET | `/api/my-payments/` | Current user's payment history |
| GET/POST | `/api/wishlist/` | Store and list saved events |
| GET/POST | `/api/ai-decoration/` | Store AI decoration requests and suggestions |
| GET/POST | `/api/assistant/` | Store AI assistant questions and replies |
| POST | `/api/contact/` | Store contact form messages |
| PATCH | `/api/profile/update/` | Update name, phone, city, and profile image |
| GET | `/api/dashboard/user/` | User page: profile, booking/payment counts, and recent history |
| GET | `/api/dashboard/manager/` | Event Manager/Admin page: managed events, bookings, payments, deleted-event count |
| GET | `/api/activity/` | Saved cancellation/removal history; Django admin can view all logs |

Use `Authorization: Bearer <access_token>` for protected endpoints.

## Frontend connection

The backend accepts frontend requests during development because CORS is enabled. First run the backend, then set the frontend API base URL to:

```js
const API_URL = "http://127.0.0.1:8000/api";
```

Test the connection in the frontend browser with:

```js
fetch(`${API_URL}/health/`).then(response => response.json()).then(console.log);
```

For protected requests, use the access token returned by `/api/login/`:

```js
fetch(`${API_URL}/profile/`, {
  headers: { Authorization: `Bearer ${localStorage.getItem("access_token")}` }
});
```

See `frontend_connection_example.js` for complete examples.

## Screenshot feature mapping

| Frontend page | Backend API |
| --- | --- |
| Concert cards / event details | `/api/events/` |
| Ticket booking / package booking | `/api/checkout/` |
| Payment successful / receipt | `/api/my-payments/` |
| Profile and account activity | `/api/profile/`, `/api/my-bookings/`, `/api/my-payments/` |
| Wishlist | `/api/wishlist/` |
| AI Decoration | `/api/ai-decoration/` |
| AI assistant chat | `/api/assistant/` |
| Contact Us | `/api/contact/` |
| User Profile / My Account | `/api/dashboard/user/` |
| Event Manager / Admin page | `/api/dashboard/manager/` |
| Removed or cancelled data history | `/api/activity/` |

## Safe remove history

The backend does **not** permanently erase important booking/event data:

- Deleting an event marks it as deleted and hides it from the public event list.
- Cancelling a booking changes its status to `CANCELLED`; the booking stays in SQLite.
- Removing a wishlist item records an audit-history entry.
- `/api/activity/` shows the saved history for the logged-in user. Django staff users can see all entries.

## GitHub notes

Do not upload `.venv`, `db.sqlite3`, or `.env`; `.gitignore` already excludes them. Copy `.env.example` to `.env` and use a strong `DJANGO_SECRET_KEY` before deploying online.
