import { useEffect, useState } from "react";
import { Alert } from "../ui/alert";
import { TopBar } from "../layout/top-bar";

export function Page(props) {
  const { title, subtitle, route, status, titleRef, action, children } = props;

  const [message, setMessage] = useState(status);

  useEffect(() => {
    setMessage(status);
    if (!status) return;

    const timer = setTimeout(() => setMessage(""), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <div className="page-shell">
      {route && <TopBar trail={route} />}

      <main className="page">
        <header className="page-header">
          <h1 ref={titleRef} tabIndex={-1} className="page-title">
            {title}
          </h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </header>

        {action && <div className="page-action">{action}</div>}

        {message && <Alert type="success">{message}</Alert>}

        {children}
      </main>
    </div>
  );
}
