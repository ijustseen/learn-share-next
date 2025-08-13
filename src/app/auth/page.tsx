import { Suspense } from "react";
import AuthContainer from "@/components/auth/AuthContainer";
import "@/styles/components/auth.scss";

export default function AuthPage() {
  return (
    <div className="auth-page">
      <Suspense
        fallback={
          <div className="auth-container">
            <div className="auth-card">
              <div className="auth-form">
                <div style={{ textAlign: "center", padding: "2rem" }}>
                  <div className="loading-spinner"></div>
                  <p>Загрузка...</p>
                </div>
              </div>
            </div>
          </div>
        }
      >
        <AuthContainer />
      </Suspense>
    </div>
  );
}
