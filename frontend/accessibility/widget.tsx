import React, { useState, useEffect } from "react";
import {
  Type,
  ZoomIn,
  ZoomOut,
  Contrast,
  Link as LinkIcon,
  Pause,
  BookOpen,
  X,
  Settings,
} from "lucide-react";

/**
 * Accessibility Widget
 * 
 * Global widget providing accessibility features:
 * - Font size adjustment
 * - Contrast inversion
 * - High contrast mode
 * - Dyslexia-friendly font
 * - Underline links
 * - Pause animations
 * - Reading mode
 * 
 * Settings persist via localStorage
 */

interface A11ySettings {
  fontSize: number;
  invertContrast: boolean;
  highContrast: boolean;
  dyslexiaFont: boolean;
  underlineLinks: boolean;
  pauseAnimations: boolean;
  readingMode: boolean;
}

const DEFAULT_SETTINGS: A11ySettings = {
  fontSize: 100,
  invertContrast: false,
  highContrast: false,
  dyslexiaFont: false,
  underlineLinks: false,
  pauseAnimations: false,
  readingMode: false,
};

export default function A11yWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<A11ySettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const saved = localStorage.getItem("a11y-settings");
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to load accessibility settings:", error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("a11y-settings", JSON.stringify(settings));
    applySettings(settings);
  }, [settings]);

  const applySettings = (newSettings: A11ySettings) => {
    const root = document.documentElement;

    root.style.fontSize = `${newSettings.fontSize}%`;

    if (newSettings.invertContrast) {
      root.style.filter = "invert(1) hue-rotate(180deg)";
    } else {
      root.style.filter = "none";
    }

    if (newSettings.highContrast) {
      root.classList.add("high-contrast");
    } else {
      root.classList.remove("high-contrast");
    }

    if (newSettings.dyslexiaFont) {
      root.style.fontFamily = "OpenDyslexic, Arial, sans-serif";
    } else {
      root.style.fontFamily = "";
    }

    if (newSettings.underlineLinks) {
      root.classList.add("underline-links");
    } else {
      root.classList.remove("underline-links");
    }

    if (newSettings.pauseAnimations) {
      root.classList.add("pause-animations");
    } else {
      root.classList.remove("pause-animations");
    }

    if (newSettings.readingMode) {
      root.classList.add("reading-mode");
    } else {
      root.classList.remove("reading-mode");
    }
  };

  const updateSetting = (key: keyof A11ySettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const increaseFontSize = () => {
    if (settings.fontSize < 150) {
      updateSetting("fontSize", settings.fontSize + 10);
    }
  };

  const decreaseFontSize = () => {
    if (settings.fontSize > 80) {
      updateSetting("fontSize", settings.fontSize - 10);
    }
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <>
      <style>
        {`
          .high-contrast {
            --text-color: #000000;
            --bg-color: #FFFFFF;
          }

          .high-contrast * {
            color: var(--text-color) !important;
            background-color: var(--bg-color) !important;
            border-color: var(--text-color) !important;
          }

          .underline-links a {
            text-decoration: underline !important;
          }

          .pause-animations *,
          .pause-animations *::before,
          .pause-animations *::after {
            animation-play-state: paused !important;
            transition: none !important;
          }

          .reading-mode header,
          .reading-mode footer,
          .reading-mode nav,
          .reading-mode aside {
            display: none !important;
          }

          .reading-mode main {
            max-width: 700px !important;
            margin: 0 auto !important;
            padding: 2rem !important;
          }

          .a11y-widget-button {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9998;
            background: #0066cc;
            color: white;
            border: none;
            border-radius: 50%;
            width: 56px;
            height: 56px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            transition: transform 0.2s;
          }

          .a11y-widget-button:hover {
            transform: scale(1.05);
          }

          .a11y-widget-button:focus-visible {
            outline: 2px solid #0066cc;
            outline-offset: 4px;
          }

          .a11y-widget-panel {
            position: fixed;
            bottom: 90px;
            right: 20px;
            z-index: 9999;
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
            width: 320px;
            max-height: 600px;
            overflow-y: auto;
          }

          .a11y-widget-header {
            padding: 16px;
            border-bottom: 1px solid #e5e7eb;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .a11y-widget-body {
            padding: 16px;
          }

          .a11y-control {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #f3f4f6;
          }

          .a11y-control:last-child {
            border-bottom: none;
          }

          .a11y-control-label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            color: #374151;
          }

          .a11y-control-action button {
            background: #f3f4f6;
            border: none;
            border-radius: 6px;
            padding: 6px 12px;
            cursor: pointer;
            font-size: 14px;
            color: #374151;
          }

          .a11y-control-action button:hover {
            background: #e5e7eb;
          }

          .a11y-toggle {
            position: relative;
            width: 48px;
            height: 24px;
            background: #d1d5db;
            border-radius: 12px;
            cursor: pointer;
            transition: background 0.2s;
          }

          .a11y-toggle.active {
            background: #0066cc;
          }

          .a11y-toggle::after {
            content: "";
            position: absolute;
            top: 2px;
            left: 2px;
            width: 20px;
            height: 20px;
            background: white;
            border-radius: 50%;
            transition: transform 0.2s;
          }

          .a11y-toggle.active::after {
            transform: translateX(24px);
          }

          .a11y-reset-button {
            width: 100%;
            margin-top: 16px;
            padding: 10px;
            background: #f3f4f6;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            color: #374151;
          }

          .a11y-reset-button:hover {
            background: #e5e7eb;
          }
        `}
      </style>

      <button
        className="a11y-widget-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Accessibility Settings"
        aria-expanded={isOpen}
      >
        <Settings className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="a11y-widget-panel" role="dialog" aria-label="Accessibility Settings Panel">
          <div className="a11y-widget-header">
            <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 600 }}>Accessibility</h2>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close accessibility settings"
              style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="a11y-widget-body">
            <div className="a11y-control">
              <div className="a11y-control-label">
                <Type className="w-5 h-5" />
                <span>Font Size: {settings.fontSize}%</span>
              </div>
              <div className="a11y-control-action" style={{ display: "flex", gap: 8 }}>
                <button onClick={decreaseFontSize} aria-label="Decrease font size">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={increaseFontSize} aria-label="Increase font size">
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="a11y-control">
              <div className="a11y-control-label">
                <Contrast className="w-5 h-5" />
                <span>Invert Contrast</span>
              </div>
              <div
                className={`a11y-toggle ${settings.invertContrast ? "active" : ""}`}
                onClick={() => updateSetting("invertContrast", !settings.invertContrast)}
                role="switch"
                aria-checked={settings.invertContrast}
                tabIndex={0}
              />
            </div>

            <div className="a11y-control">
              <div className="a11y-control-label">
                <Contrast className="w-5 h-5" />
                <span>High Contrast</span>
              </div>
              <div
                className={`a11y-toggle ${settings.highContrast ? "active" : ""}`}
                onClick={() => updateSetting("highContrast", !settings.highContrast)}
                role="switch"
                aria-checked={settings.highContrast}
                tabIndex={0}
              />
            </div>

            <div className="a11y-control">
              <div className="a11y-control-label">
                <Type className="w-5 h-5" />
                <span>Dyslexia Font</span>
              </div>
              <div
                className={`a11y-toggle ${settings.dyslexiaFont ? "active" : ""}`}
                onClick={() => updateSetting("dyslexiaFont", !settings.dyslexiaFont)}
                role="switch"
                aria-checked={settings.dyslexiaFont}
                tabIndex={0}
              />
            </div>

            <div className="a11y-control">
              <div className="a11y-control-label">
                <LinkIcon className="w-5 h-5" />
                <span>Underline Links</span>
              </div>
              <div
                className={`a11y-toggle ${settings.underlineLinks ? "active" : ""}`}
                onClick={() => updateSetting("underlineLinks", !settings.underlineLinks)}
                role="switch"
                aria-checked={settings.underlineLinks}
                tabIndex={0}
              />
            </div>

            <div className="a11y-control">
              <div className="a11y-control-label">
                <Pause className="w-5 h-5" />
                <span>Pause Animations</span>
              </div>
              <div
                className={`a11y-toggle ${settings.pauseAnimations ? "active" : ""}`}
                onClick={() => updateSetting("pauseAnimations", !settings.pauseAnimations)}
                role="switch"
                aria-checked={settings.pauseAnimations}
                tabIndex={0}
              />
            </div>

            <div className="a11y-control">
              <div className="a11y-control-label">
                <BookOpen className="w-5 h-5" />
                <span>Reading Mode</span>
              </div>
              <div
                className={`a11y-toggle ${settings.readingMode ? "active" : ""}`}
                onClick={() => updateSetting("readingMode", !settings.readingMode)}
                role="switch"
                aria-checked={settings.readingMode}
                tabIndex={0}
              />
            </div>

            <button className="a11y-reset-button" onClick={resetSettings}>
              Reset to Defaults
            </button>
          </div>
        </div>
      )}
    </>
  );
}
