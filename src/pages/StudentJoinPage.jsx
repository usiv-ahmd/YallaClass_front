// src/pages/StudentJoinPage.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, KeyRound, Palette } from "lucide-react";

import { usePlayerSession } from "../hooks/usePlayerSession";
import AvatarCharacter from "../components/student/AvatarCharacter.jsx";
import ColorPicker from "../components/ui/ColorPicker.jsx";
import { AVATAR_PRESETS, buildAvatarPayload } from "../adapters/roster.adapter.js"; 
import Loading from "../components/ui/Loading.jsx";
import "../styles/student-page.css";

function defaultAvatar() {
  return { preset: "SHOUSHA", color: "#FF5A5F" };
}

export default function StudentJoinPage() {
  const navigate = useNavigate();
  const params = useParams();
  const routeCode = String(params.code || "").trim().toUpperCase();

  const [code, setCode] = useState(routeCode);
  const [name, setName] = useState("");
  const [nickname, setNickname] = useState("");
  const [avatar, setAvatar] = useState(defaultAvatar());
  const [showAvatar, setShowAvatar] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const session = usePlayerSession(code || "");
  const publicSession = session.publicSession;

  useEffect(() => {
    if (session.participant) {
      navigate(`/join/${code}`, { replace: true });
    }
  }, [session.participant, code, navigate]);

  const canSubmit = useMemo(() => {
    if (!code || code.length !== 6) return false;
    if (!nickname.trim()) return false;
    return true;
  }, [code, nickname]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setBusy(true);

    try {
      buildAvatarPayload(avatar);

      const result = await session.join({
        code,
        name: name.trim(),
        nickname: nickname.trim(),
        avatar,
      });
      
      if (result && result.participant) {
        session.setParticipant(result.participant); 
      }
    } catch (e) {
      setError(e.message || "تعذّر الانضمام للجلسة");
    } finally {
      setBusy(false);
    }
  };

  if (session.loading && !publicSession) {
    return (
      <div className="page">
        <Loading title="بنحمّل الجلسة..." description="ثانية" />
      </div>
    );
  }

  return (
    <div className="page student-join-page">
      <main className="dashboard">
        <div className="layout">
          <div className="card stack-card auth-container">
            <div className="card-heading">
              <div className="card-heading-title">
                <span className="card-icon yellow">
                  <KeyRound size={26} />
                </span>
                <div>
                  <span className="card-eyebrow">انضم في ثواني</span>
                  <h2>ادخل الحصة</h2>
                </div>
                <LinkButton navigate={navigate} />
              </div>
            </div>
            
            {session.error && <p className="error-alert">{session.error}</p>}
            {error && <p className="error-alert">{error}</p>}

            {!routeCode && (
              <div>
                <label>كود الجلسة</label>
                <div className="input-wrap">
                  <input
                    type="text"
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))
                    }
                    placeholder="ABC123"
                    dir="ltr"
                    maxLength={6}
                    autoComplete="off"
                  />
                </div>
              </div>
            )}

            {publicSession && (
              <div className="student-session-summary">
                <strong>{publicSession.quiz?.title || "جلسة لايف"}</strong>
                <span>
                  {publicSession.quiz?.questionCount || 0} سؤال ·{" "}
                  {publicSession.participantCount || 0} طالب
                </span>
                <span
                  className={`status-badge ${
                    publicSession.status === "LIVE"
                      ? "session-status-live"
                      : "session-status-lobby"
                  }`}
                >
                  {publicSession.status === "LIVE" ? "شغّالة" : "لوبي"}
                </span>
              </div>
            )}

            <form className="modal-content" onSubmit={handleSubmit}>
              <div>
                <label>اسم الشهرة</label>
                <div className="input-wrap">
                  <input
                    type="text"
                    value={nickname}
                    onChange={(event) => setNickname(event.target.value)}
                    placeholder="اسمك في الحصة"
                    maxLength={50}
                    required
                  />
                </div>
              </div>

              <div>
                <label>الاسم (اختياري)</label>
                <div className="input-wrap">
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="اسمك الكامل"
                    maxLength={80}
                  />
                </div>
              </div>

              <label>لون شوشة (الأفاتار)</label>              
              <div className="color-picker-container">
                <button className="custom-color-button" style={{ "--hair": avatar.color }} title="دوس لتغيير اللون" type="button" onClick={() => setIsPickerOpen(true)}>
                  <Palette color={avatar.color === "#FFFFFF" || avatar.color === "#FFD23F" ? "#000" : "#FFF"} size={26} />
                </button>

                <div className="color-picker-preview">
                  <AvatarCharacter preset={avatar.preset} hairColor={avatar.color} mode="full" size={130} />
                </div>
              </div>

              <button
                type="button"
                className="button button-primary ghost"
                onClick={() => setShowAvatar((value) => !value)}
              >
                <Palette size={16} />
                {showAvatar ? "إخفاء الأفاتار" : "اختيار شكل الأفاتار"}
              </button>

              {showAvatar && (
                <div className="avatar-picker">
                  <div className="type-selector">
                    {AVATAR_PRESETS.map((preset) => (
                      <button
                        type="button"
                        key={preset.id}
                        className={`type-chip${avatar.preset === preset.id ? " selected" : ""}`}
                        onClick={() =>
                          setAvatar((prev) => ({ ...prev, preset: preset.id }))
                        }
                        aria-pressed={avatar.preset === preset.id}
                      >
                        {preset.emoji} {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="button button-primary turquoise"
                disabled={busy || !canSubmit}
              >
                {busy ? "بننضم..." : "انضم للجلسة"}
              </button>
            </form>
          </div>
        </div>
      </main>
      
      {isPickerOpen && (
        <ColorPicker 
          color={avatar.color} 
          onChange={(newColor) => setAvatar((prev) => ({ ...prev, color: newColor }))} 
          onClose={() => setIsPickerOpen(false)} 
        />
      )}
    </div>
  );
}

function LinkButton({ navigate }) {
  return (
    <button
      type="button"
      className="button button-primary ghost"
      onClick={() => navigate("/")}
    >
      <ArrowLeft size={16} /> رجوع
    </button>
  );
}